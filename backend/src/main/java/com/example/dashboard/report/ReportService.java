package com.example.dashboard.report;

import com.example.dashboard.Transaction;
import org.springframework.data.mongodb.core.ReactiveMongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Mono;

import java.io.StringWriter;
import java.time.*;
import java.util.List;

@Service
public class ReportService {

    private final ReactiveMongoTemplate mongoTemplate;

    public ReportService(ReactiveMongoTemplate mongoTemplate) {
        this.mongoTemplate = mongoTemplate;
    }

    //  DAILY REPORT
    public Mono<String> generateDailyReport(LocalDate date) {
        Instant start = date.atStartOfDay(ZoneOffset.UTC).toInstant();
        Instant end = date.plusDays(1).atStartOfDay(ZoneOffset.UTC).toInstant();
        return generateCsv(start, end);
    }

    //   RANGE REPORT
    public Mono<String> generateRangeReport(LocalDate startDate, LocalDate endDate) {
        Instant start = startDate.atStartOfDay(ZoneOffset.UTC).toInstant();
        Instant end = endDate.plusDays(1).atStartOfDay(ZoneOffset.UTC).toInstant();
        return generateCsv(start, end);
    }

    //   CORE CSV GENERATOR
    private Mono<String> generateCsv(Instant start, Instant end) {

        Query query = new Query(
                Criteria.where("createdAt").gte(start).lt(end)
        );

        return mongoTemplate.find(query, Transaction.class)
                .collectList()
                .map(this::buildCsv);
    }

    //   CSV BUILDER
    private String buildCsv(List<Transaction> list) {

        StringWriter csv = new StringWriter();

        csv.append("Transaction ID,Email,Amount,Status,Payment Mode,Provider,Merchant,Refund Status,Chargeback,Created At\n");

        for (Transaction t : list) {
            csv.append(t.getTransactionId()).append(",");
            csv.append(t.getCustomerEmail()).append(",");
            csv.append(String.valueOf(t.getAmount())).append(",");
            csv.append(t.getStatus()).append(",");
            csv.append(t.getPaymentMode()).append(",");
            csv.append(t.getPaymentProvider()).append(",");
            csv.append(t.getMerchantName()).append(",");
            csv.append(t.getRefundStatus()).append(",");
            csv.append(String.valueOf(t.isChargeback())).append(",");
            csv.append(t.getCreatedAt().toString()).append("\n");
        }

        return csv.toString();
    }
}