package com.rosokha.auth_service.services;

import com.rosokha.auth_service.exception.InvalidAvatarException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@Service
@Slf4j
public class AvatarStorageService {

    private static final long MAX_AVATAR_SIZE_BYTES = 2L * 1024 * 1024;
    private static final Set<String> ALLOWED_CONTENT_TYPES =
            Set.of("image/jpeg", "image/png", "image/webp");

    private final Path avatarDir;
    private final String avatarUrlPrefix;

    public AvatarStorageService(
            @Value("${storage.avatar-dir:uploads/avatars}") String avatarDir,
            @Value("${storage.avatar-url-prefix:/api/auth/avatars}") String avatarUrlPrefix
    ) {
        this.avatarDir = Paths.get(avatarDir).toAbsolutePath().normalize();
        this.avatarUrlPrefix = stripTrailingSlash(avatarUrlPrefix);
    }

    public String store(UUID userId, MultipartFile file) {
        validate(file);

        String extension;
        try {
            extension = detectExtension(file);
        } catch (IOException exception) {
            log.error("Failed to read avatar header: userId={}", userId, exception);
            throw new IllegalStateException("Could not read avatar file", exception);
        }

        String filename = userId + "-" + UUID.randomUUID() + "." + extension;
        Path target = avatarDir.resolve(filename).normalize();
        if (!target.startsWith(avatarDir)) {
            throw new InvalidAvatarException("Invalid avatar file path");
        }

        try {
            Files.createDirectories(avatarDir);
            try (InputStream inputStream = file.getInputStream()) {
                Files.copy(inputStream, target, StandardCopyOption.REPLACE_EXISTING);
            }
        } catch (IOException exception) {
            log.error("Failed to store avatar: userId={}", userId, exception);
            throw new IllegalStateException("Could not store avatar file", exception);
        }

        String avatarUrl = avatarUrlPrefix + "/" + filename;
        log.info("Avatar stored: userId={}, avatarUrl={}", userId, avatarUrl);
        return avatarUrl;
    }

    public boolean isManagedAvatarUrl(String avatarUrl) {
        return resolveManagedAvatar(avatarUrl) != null;
    }

    public boolean existsByUrl(String avatarUrl) {
        Path path = resolveManagedAvatar(avatarUrl);
        return path != null && Files.isRegularFile(path);
    }

    public void deleteIfManaged(String avatarUrl) {
        Path path = resolveManagedAvatar(avatarUrl);
        if (path == null) {
            return;
        }

        try {
            if (Files.deleteIfExists(path)) {
                log.info("Old avatar deleted: avatarUrl={}", avatarUrl);
            }
        } catch (IOException exception) {
            log.warn("Failed to delete old avatar: avatarUrl={}", avatarUrl, exception);
        }
    }

    private void validate(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new InvalidAvatarException("Avatar file is required");
        }
        if (file.getSize() > MAX_AVATAR_SIZE_BYTES) {
            throw new InvalidAvatarException("Avatar must be 2 MB or smaller");
        }

        String contentType = file.getContentType();
        String normalizedContentType = contentType == null
                ? null
                : contentType.split(";", 2)[0].trim().toLowerCase(Locale.ROOT);
        if (normalizedContentType == null || !ALLOWED_CONTENT_TYPES.contains(normalizedContentType)) {
            throw new InvalidAvatarException("Avatar must be a JPEG, PNG or WebP image");
        }
    }

    private String detectExtension(MultipartFile file) throws IOException {
        byte[] header;
        try (InputStream inputStream = file.getInputStream()) {
            header = inputStream.readNBytes(12);
        }

        if (isPng(header)) {
            return "png";
        }
        if (isJpeg(header)) {
            return "jpg";
        }
        if (isWebp(header)) {
            return "webp";
        }
        throw new InvalidAvatarException("Avatar file is not a valid JPEG, PNG or WebP image");
    }

    private boolean isPng(byte[] header) {
        return header.length >= 8
                && (header[0] & 0xFF) == 0x89
                && header[1] == 'P'
                && header[2] == 'N'
                && header[3] == 'G'
                && (header[4] & 0xFF) == 0x0D
                && (header[5] & 0xFF) == 0x0A
                && (header[6] & 0xFF) == 0x1A
                && (header[7] & 0xFF) == 0x0A;
    }

    private boolean isJpeg(byte[] header) {
        return header.length >= 3
                && (header[0] & 0xFF) == 0xFF
                && (header[1] & 0xFF) == 0xD8
                && (header[2] & 0xFF) == 0xFF;
    }

    private boolean isWebp(byte[] header) {
        return header.length >= 12
                && header[0] == 'R'
                && header[1] == 'I'
                && header[2] == 'F'
                && header[3] == 'F'
                && header[8] == 'W'
                && header[9] == 'E'
                && header[10] == 'B'
                && header[11] == 'P';
    }

    private Path resolveManagedAvatar(String avatarUrl) {
        if (avatarUrl == null) {
            return null;
        }

        String prefix = avatarUrlPrefix + "/";
        if (!avatarUrl.startsWith(prefix)) {
            return null;
        }

        String filename = avatarUrl.substring(prefix.length());
        if (filename.isBlank()
                || filename.contains("/")
                || filename.contains("\\")
                || filename.contains("..")) {
            return null;
        }

        Path path = avatarDir.resolve(filename).normalize();
        return path.startsWith(avatarDir) ? path : null;
    }

    private String stripTrailingSlash(String value) {
        if (value == null || value.isBlank()) {
            return "/api/auth/avatars";
        }

        String trimmed = value.trim();
        while (trimmed.endsWith("/")) {
            trimmed = trimmed.substring(0, trimmed.length() - 1);
        }
        return trimmed;
    }
}
