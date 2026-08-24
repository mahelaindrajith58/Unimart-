package lk.ac.kln.unimart.auth.repository;

import lk.ac.kln.unimart.auth.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUniversityEmail(String email);
    boolean existsByUniversityEmail(String email);
}
