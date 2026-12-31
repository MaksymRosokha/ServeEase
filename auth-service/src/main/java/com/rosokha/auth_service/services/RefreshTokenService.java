package com.rosokha.auth_service.services;

import com.rosokha.auth_service.exception.InvalidRefreshTokenException;
import com.rosokha.auth_service.model.RefreshToken;
import com.rosokha.auth_service.model.User;
import com.rosokha.auth_service.repository.RefreshTokenRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.Base64;
import java.util.HexFormat;

@Service
@Transactional
@Slf4j
public class RefreshTokenService {
    private final RefreshTokenRepository repository;
    private final Duration ttl;
    private final SecureRandom random = new SecureRandom();

    public RefreshTokenService(RefreshTokenRepository repository,
                               @Value("${jwt.refresh-ttl-days}") long ttlDays) {
        this.repository = repository;
        this.ttl = Duration.ofDays(ttlDays);
    }

    public record Rotation(User user, String newRefreshToken) {}

    public String create(User user) {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        String rawToken = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        OffsetDateTime expiresAt = OffsetDateTime.now(ZoneOffset.UTC).plus(ttl);

        repository.save(RefreshToken.builder()
                .user(user)
                .tokenHash(hash(rawToken))
                .expiresAt(expiresAt)
                .build());

        log.debug("Refresh token issued: userId={}, expiresAt={}", user.getId(), expiresAt);
        return rawToken;
    }

    public Rotation rotate(String rawToken) {
        OffsetDateTime now = OffsetDateTime.now(ZoneOffset.UTC);
        RefreshToken token = repository.findByTokenHash(hash(rawToken))
                .orElseThrow(() -> {
                    log.warn("Refresh token rejected: token not found");
                    return new InvalidRefreshTokenException();
                });

        User user = token.getUser();

        if (token.getRevokedAt() != null) {
            log.warn("Refresh token rejected: already revoked, userId={}", user.getId());
            throw new InvalidRefreshTokenException();
        }
        if (!token.getExpiresAt().isAfter(now)) {
            log.warn("Refresh token rejected: expired, userId={}", user.getId());
            throw new InvalidRefreshTokenException();
        }
        if (!user.isActive()) {
            log.warn("Refresh token rejected: user inactive, userId={}", user.getId());
            throw new InvalidRefreshTokenException();
        }

        token.setRevokedAt(now);
        String newRefreshToken = create(user);
        log.debug("Refresh token rotated: userId={}", user.getId());
        return new Rotation(user, newRefreshToken);
    }

    public void revoke(String rawToken) {
        repository.findByTokenHash(hash(rawToken))
                .filter(t -> t.getRevokedAt() == null)
                .ifPresentOrElse(
                        t -> {
                            t.setRevokedAt(OffsetDateTime.now(ZoneOffset.UTC));
                            log.info("Refresh token revoked: userId={}", t.getUser().getId());
                        },
                        () -> log.debug("Refresh token revoke skipped: token not found or already revoked")
                );
    }

    private String hash(String rawToken) {
        try {
            byte[] digest = MessageDigest.getInstance("SHA-256")
                    .digest(rawToken.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
}
