package dev.rohitkisto.kistocoin.dto;

public class ApiResponse<T> {
    private final T data;
    private final String message;
    private final boolean success;

    public ApiResponse(T data, String message, boolean success) {
        this.data = data;
        this.message = message;
        this.success = success;
    }

    public ApiResponse(T data) {
        this(data, null, true);
    }

    public T getData() {
        return data;
    }

    public String getMessage() {
        return message;
    }

    public boolean getSuccess() {
        return success;
    }
}
