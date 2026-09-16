package devpilot.backend.repository;

import devpilot.backend.entity.user;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface UserRepository extends JpaRepository<user, UUID> {

    Optional<user> findByGithubId(Long githubId);
}
