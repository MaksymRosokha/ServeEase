package com.rosokha.auth_service.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.nio.file.Path;
import java.nio.file.Paths;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    private final Path avatarDir;
    private final String avatarUrlPrefix;

    public WebConfig(
            @Value("${storage.avatar-dir:uploads/avatars}") String avatarDir,
            @Value("${storage.avatar-url-prefix:/api/auth/avatars}") String avatarUrlPrefix
    ) {
        this.avatarDir = Paths.get(avatarDir).toAbsolutePath().normalize();
        this.avatarUrlPrefix = stripTrailingSlash(avatarUrlPrefix);
    }

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String location = avatarDir.toUri().toString();
        if (!location.endsWith("/")) {
            location += "/";
        }

        registry.addResourceHandler(avatarUrlPrefix + "/**")
                .addResourceLocations(location)
                .setCachePeriod(3600);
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
