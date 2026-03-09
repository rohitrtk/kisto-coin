package dev.rohitkisto.kistocoin.model;

import java.util.LinkedHashMap;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonIgnore;

import dev.rohitkisto.kistocoin.util.Sha256Util;
import dev.rohitkisto.kistocoin.util.TransactionUtil;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.SerializationFeature;

public class Transaction {
    
    private final String from;
    private final String to;
    private final long amount;
    private final String signature;
    private final long timestamp;
    
    private String hash;

    public Transaction(
        String from,
        String to,
        long amount,
        long timestamp,
        String signature
    ) {
        this.from = from;
        this.to = to;
        this.amount = amount;
        this.signature = signature;
        this.timestamp = timestamp;

        this.hash = calculateHash();
    }

    private String calculateHash() {
        return Sha256Util.sha256(from + to + amount + Long.toString(timestamp));
    }

    public boolean verifySignature() {
        if(from == null) {
            return true;
        }

        return TransactionUtil.verify(from, signature, getMessage());
    }

    @JsonIgnore
    public String getMessage() {
        try {
            ObjectMapper mapper = new ObjectMapper();
            mapper
                .serializationConfig()
                .withFeatures(SerializationFeature.ORDER_MAP_ENTRIES_BY_KEYS);

            Map<String, Object> txData = new LinkedHashMap<>();
            txData.put("amount", amount);
            txData.put("from", from);
            txData.put("timestamp", timestamp);
            txData.put("to", to);
            
            return mapper.writeValueAsString(txData);
        } catch(Exception e) {
            throw new RuntimeException(e);
        }
    }

    public String getFrom() {
        return from;
    }

    public String getTo() {
        return to;
    }

    public long getAmount() {
        return amount;
    }

    public String getSignature() {
        return signature;
    }

    public String getHash() {
        return hash;
    }

    public long getTimestamp() {
        return timestamp;
    }
}
