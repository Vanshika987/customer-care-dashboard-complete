package com.example.dashboard.analytics;

import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.ReactiveMongoTemplate;
import org.springframework.data.mongodb.core.aggregation.Aggregation;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;

@RestController
@RequestMapping("/analytics")
@CrossOrigin(origins = "http://localhost:3000")   // ✅ FIX
public class AnalyticsController {

    private final ReactiveMongoTemplate mongoTemplate;

    public AnalyticsController(ReactiveMongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }
    
    //  Status Summary
    @GetMapping("/status-summary")
    public Flux<StatusSummaryResponse> getStatusSummary() {

        Aggregation aggregation = Aggregation.newAggregation(
                Aggregation.match(Criteria.where("status").exists(true).ne(null)),
                Aggregation.group("status").count().as("count"),
                Aggregation.project("count")
                        .and("_id").as("status")
                        .andExclude("_id")
        );

        return mongoTemplate.aggregate(
                aggregation,
                "transactions",
                StatusSummaryResponse.class
        );
    }

    
    //  Failure Trend
    @GetMapping("/failure-trend")
    public Flux<FailureTrendPoint> getFailureTrend() {

        Aggregation aggregation = Aggregation.newAggregation(
                Aggregation.match(Criteria.where("status").is("FAILED")),
                Aggregation.project()
                        .andExpression("dateToString('%Y-%m-%d', $createdAt)")
                        .as("date"),
                Aggregation.group("date").count().as("count"),
                Aggregation.project("count")
                        .and("_id").as("date")
                        .andExclude("_id"),
                Aggregation.sort(Sort.Direction.ASC, "date")
        );

        return mongoTemplate.aggregate(
                aggregation,
                "transactions",
                FailureTrendPoint.class
        );
    }

    
    //  Refund & Chargeback
    @GetMapping("/refund-chargeback-summary")
    public Mono<RefundChargebackSummary> getRefundChargebackSummary() {

        Mono<Long> total =
                mongoTemplate.count(new org.springframework.data.mongodb.core.query.Query(), "transactions");

        Mono<Long> refunds =
                mongoTemplate.count(
                        new org.springframework.data.mongodb.core.query.Query(
                                Criteria.where("refundStatus").ne("NONE")
                        ),
                        "transactions"
                );

        Mono<Long> chargebacks =
                mongoTemplate.count(
                        new org.springframework.data.mongodb.core.query.Query(
                                Criteria.where("chargeback").is(true)
                        ),
                        "transactions"
                );

        return Mono.zip(total, refunds, chargebacks)
                .map(t -> {
                    RefundChargebackSummary r = new RefundChargebackSummary();
                    r.setTotalTransactions(t.getT1());
                    r.setRefundCount(t.getT2());
                    r.setChargebackCount(t.getT3());
                    return r;
                });
    }
}
