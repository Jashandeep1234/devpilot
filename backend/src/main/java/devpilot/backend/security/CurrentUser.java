package devpilot.backend.security;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
public class CurrentUser {



    public AppUserPrincipal require(){
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if(auth == null || !(auth.getPrincipal() instanceof AppUserPrincipal)){
                throw new RuntimeException("Unauthorized");
            }
            return (AppUserPrincipal) auth.getPrincipal();
        }


}
