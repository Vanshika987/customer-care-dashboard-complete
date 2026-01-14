package com.example.dashboard;

import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.repository.ReactiveMongoRepository;
import reactor.core.publisher.Flux;

public interface TransactionRepository extends ReactiveMongoRepository<Transaction, String> {

    Flux<Transaction> findByStatus(String status, Sort sort);
    Flux<Transaction> findByPaymentMode(String paymentMode, Sort sort);
    Flux<Transaction> findByPaymentProvider(String paymentProvider, Sort sort);
    Flux<Transaction> findByMerchantName(String merchantName, Sort sort);
}
