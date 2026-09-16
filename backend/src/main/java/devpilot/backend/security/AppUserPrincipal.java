package devpilot.backend.security;

import devpilot.backend.entity.user;
import org.jspecify.annotations.Nullable;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.AuthorityUtils;
import org.springframework.security.oauth2.core.user.OAuth2User;

import java.util.Collection;
import java.util.Map;
import java.util.UUID;

public class AppUserPrincipal implements OAuth2User {
    public final user user;
    private final Map<String, Object> attribute;


    public AppUserPrincipal(user user, Map<String, Object> attribute) {
        this.user = user;
        this.attribute = attribute;
    }

    public UUID getId(){
        return user.getId();
    }
    public user getUser() {
        return user;
    }
    public Map<String, Object> getAttribute() {
        return attribute;
    }

    @Override
    public @Nullable <A> A getAttribute(String name) {
        return OAuth2User.super.getAttribute(name);
    }

    @Override
    public Map<String, Object> getAttributes() {
        return Map.of();
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return AuthorityUtils.createAuthorityList("ROLE_USER");
    }

    @Override
    public String getName() {
        return user.getId().toString();
    }
}
