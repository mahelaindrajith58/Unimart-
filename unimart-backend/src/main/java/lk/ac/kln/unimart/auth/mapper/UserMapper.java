package lk.ac.kln.unimart.auth.mapper;

import lk.ac.kln.unimart.auth.dto.UserResponse;
import lk.ac.kln.unimart.auth.entity.User;
import org.springframework.stereotype.Component;

@Component
public class UserMapper {
    public UserResponse toResponse(User user) {
        if (user == null) return null;
        return new UserResponse(
            user.getId(),
            user.getUniversityEmail(),
            user.getFullName(),
            user.getRole()
        );
    }
}
