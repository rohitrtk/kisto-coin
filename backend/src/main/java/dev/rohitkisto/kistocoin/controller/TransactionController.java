package dev.rohitkisto.kistocoin.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import dev.rohitkisto.kistocoin.dto.ApiResponse;
import dev.rohitkisto.kistocoin.dto.SignedTransaction;
import dev.rohitkisto.kistocoin.model.Transaction;
import dev.rohitkisto.kistocoin.service.TransactionService;
import dev.rohitkisto.kistocoin.util.TransactionUtil;

@RestController
@RequestMapping("/transaction")
public class TransactionController {
    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping("/send")
    public ResponseEntity<ApiResponse<Boolean>> sendTransaction(@RequestBody SignedTransaction signedTransaction) {
        var added = transactionService.sendTransaction(signedTransaction);
        return ResponseEntity.ok(new ApiResponse<>(added));
    }

    @PostMapping("/verifyTransaction")
    public ResponseEntity<ApiResponse<Boolean>> verifyTransaction(@RequestBody SignedTransaction signedTransaction) {
        Transaction tx = signedTransaction.toTransaction();
        var verified = TransactionUtil.verify(signedTransaction.getFrom(), signedTransaction.getSignature(), tx.getMessage());
        return ResponseEntity.ok(new ApiResponse<>(verified));
    }
}
