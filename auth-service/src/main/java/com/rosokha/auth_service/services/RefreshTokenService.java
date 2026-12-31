package com.rosokha.auth_service.services;

import com.rosokha.auth_service.exception.InvalidRefreshTokenException;
import com.rosokha.auth_service.model.RefreshToken;
import com.rosokha.auth_service.model.User;
import com.rosokha.auth_service.repository.RefreshTokenRepository;
import jakarta.transaction.Transactional;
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

        repository.save(RefreshToken.builder()
                .user(user)
                .tokenHash(hash(rawToken))
                .expiresAt(OffsetDateTime.now(ZoneOffset.UTC).plus(ttl))
                .build());

        return rawToken;
    }

    public Rotation rotate(String rawToken) {
        RefreshToken token = repository.findByTokenHash(hash(rawToken))
                .orElseThrow(InvalidRefreshTokenException::new);

        User user = token.getUser();

        if (token.getRevokedAt() != null
                || !token.getExpiresAt().isAfter(OffsetDateTime.now(ZoneOffset.UTC))
                || !user.isActive()) {
            throw new InvalidRefreshTokenException();
        }

        token.setRevokedAt(OffsetDateTime.now(ZoneOffset.UTC));
        return new Rotation(user, create(user));
    }

    public void revoke(String rawToken) {
        repository.findByTokenHash(hash(rawToken))
                .filter(t -> t.getRevokedAt() == null)
                .ifPresent(t -> t.setRevokedAt(OffsetDateTime.now(ZoneOffset.UTC)));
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
