package dev.rohitkisto.kistocoin.dto;

import java.util.List;

public class Paginated<T> {
    private final List<T> data;
    private final int total;

    public Paginated(List<T> data, int total) {
        this.data = data;
        this.total = total;
    }

    public List<T> getData() {
        return this.data;
    }

    public int getTotal() {
        return this.total;
    }
}
