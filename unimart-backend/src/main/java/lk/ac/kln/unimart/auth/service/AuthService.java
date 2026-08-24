package lk.ac.kln.unimart.auth.service;

import lk.ac.kln.unimart.auth.dto.AuthResponse;
import lk.ac.kln.unimart.auth.dto.LoginRequest;
import lk.ac.kln.unimart.auth.dto.LoginRequest;
import lk.ac.kln.unimart.auth.dto.RefreshTokenRequest;
import lk.ac.kln.unimart.auth.dto.RegisterRequest;
import lk.ac.kln.unimart.auth.dto.UserResponse;
import lk.ac.kln.unimart.auth.entity.Role;
import lk.ac.kln.unimart.auth.entity.User;
import lk.ac.kln.unimart.auth.mapper.UserMapper;
import lk.ac.kln.unimart.auth.repository.UserRepository;
import lk.ac.kln.unimart.common.exception.ConflictException;
import lk.ac.kln.unimart.common.exception.UnauthorizedException;
import lk.ac.kln.unimart.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final UserMapper userMapper;

    public AuthService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder,
                       JwtService jwtService,
                       UserMapper userMapper) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userMapper = userMapper;
    }

    @Transactional
    public UserResponse register(RegisterRequest request) {
        if (userRepository.existsByUniversityEmail(request.email())) {
            throw new ConflictException("Email address already registered");
        }

        User user = new User(
            request.email().toLowerCase().trim(),
            passwordEncoder.encode(request.password()),
            request.fullName().trim(),
            Role.STUDENT
        );

        User savedUser = userRepository.save(user);
        return userMapper.toResponse(savedUser);
    }

    @Transactional(readOnly = true)
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByUniversityEmail(request.email().toLowerCase().trim())
            .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email or password");
        }

        String token = jwtService.generateToken(user.getUniversityEmail(), user.getRole().name());
        String refreshToken = jwtService.generateRefreshToken(user.getUniversityEmail());
        return new AuthResponse(
            token,
            refreshToken,
            "Bearer",
            jwtService.getAccessMinutes(),
            userMapper.toResponse(user)
        );
    }

    @Transactional(readOnly = true)
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        try {
            String email = jwtService.extractSubject(request.refreshToken());
            User user = userRepository.findByUniversityEmail(email)
                .orElseThrow(() -> new UnauthorizedException("Invalid refresh token"));
                
            String newAccessToken = jwtService.generateToken(user.getUniversityEmail(), user.getRole().name());
            String newRefreshToken = jwtService.generateRefreshToken(user.getUniversityEmail());
            
            return new AuthResponse(
                newAccessToken,
                newRefreshToken,
                "Bearer",
                jwtService.getAccessMinutes(),
                userMapper.toResponse(user)
            );
        } catch (Exception e) {
            throw new UnauthorizedException("Invalid or expired refresh token");
        }
    }
}
