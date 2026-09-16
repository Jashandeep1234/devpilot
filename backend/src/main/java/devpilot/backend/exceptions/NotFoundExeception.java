package devpilot.backend.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.NOT_FOUND)
public class NotFoundExeception extends RuntimeException{
 public NotFoundExeception (String message){
     super(message);
 }
}
