package com.example.dashboard;

import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.ReactiveMongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

import java.time.Instant;
import java.util.List;


@RestController
@RequestMapping("/transactions")
@CrossOrigin(origins = "http://localhost:3000")
public class TransactionController {

  private final TransactionRepository repository;
  private final ReactiveMongoTemplate mongoTemplate;

  public TransactionController(TransactionRepository repository,
                               ReactiveMongoTemplate mongoTemplate) {
    this.repository = repository;
    this.mongoTemplate = mongoTemplate;
  }

  @GetMapping
  public Flux<Transaction> getTransactions(
          @RequestParam(value = "status", required = false) String status,
          @RequestParam(value = "paymentMode", required = false) String paymentMode,
          @RequestParam(value = "paymentProvider", required = false) String paymentProvider,
          @RequestParam(value = "merchantName", required = false) String merchantName,
          @RequestParam(value = "fromDate", required = false) Instant fromDate,
          @RequestParam(value = "toDate", required = false) Instant toDate
  ) {

    Query query = new Query();

    if (status != null && !status.isBlank()) {
      query.addCriteria(Criteria.where("status").is(status));
    }

    if (paymentMode != null && !paymentMode.isBlank()) {
      query.addCriteria(Criteria.where("paymentMode").is(paymentMode));
    }

    if (paymentProvider != null && !paymentProvider.isBlank()) {
      query.addCriteria(Criteria.where("paymentProvider").is(paymentProvider));
    }

    if (merchantName != null && !merchantName.isBlank()) {
      query.addCriteria(Criteria.where("merchantName").is(merchantName));
    }

    if (fromDate != null && toDate != null) {
      query.addCriteria(
              Criteria.where("createdAt").gte(fromDate).lte(toDate)
      );
    }

    query.with(Sort.by(Sort.Direction.DESC, "createdAt"));
    return mongoTemplate.find(query, Transaction.class);
  }

  @GetMapping("/search")
  public Flux<Transaction> searchTransactions(
          @RequestParam("query") String query
  ) {
    Query q = new Query();
    q.addCriteria(
            new Criteria().orOperator(
                    Criteria.where("transactionId").regex(query, "i"),
                    Criteria.where("customerEmail").regex(query, "i")
            )
    );
    q.with(Sort.by(Sort.Direction.DESC, "createdAt"));
    return mongoTemplate.find(q, Transaction.class);
  }

  @GetMapping("/merchants")
  public Mono<List<String>> getMerchants() {
    return mongoTemplate
            .findDistinct(new Query(), "merchantName", Transaction.class, String.class)
            .sort()
            .collectList();
  }
}
