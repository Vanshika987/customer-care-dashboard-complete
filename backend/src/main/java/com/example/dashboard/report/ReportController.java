package com.example.dashboard.report;

import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Mono;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;

@RestController
@RequestMapping("/reports")
@CrossOrigin(origins = "http://localhost:3000")
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }


    //   DAILY REPORT
    //   URL: /reports/daily?date=YYYY-MM-DD
    @GetMapping(value = "/daily", produces = "text/csv")
    public Mono<ResponseEntity<byte[]>> dailyReport(
            @RequestParam(name = "date") String date
    ) {
        return reportService.generateDailyReport(LocalDate.parse(date))
                .map(csv -> buildCsvResponse(csv, "daily-report-" + date + ".csv"));
    }

    
    //   RANGE REPORT (USED BY MONTHLY & YEARLY)
    //   URL: /reports/range?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD
    @GetMapping(value = "/range", produces = "text/csv")
    public Mono<ResponseEntity<byte[]>> rangeReport(
            @RequestParam(name = "startDate") String startDate,
            @RequestParam(name = "endDate") String endDate
    ) {
        return reportService.generateRangeReport(
                        LocalDate.parse(startDate),
                        LocalDate.parse(endDate)
                )
                .map(csv -> buildCsvResponse(
                        csv,
                        "report-" + startDate + "-to-" + endDate + ".csv"
                ));
    }

    
    //   CSV RESPONSE BUILDER
    private ResponseEntity<byte[]> buildCsvResponse(String csv, String filename) {
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=" + filename)
                .contentType(MediaType.TEXT_PLAIN)
                .body(csv.getBytes(StandardCharsets.UTF_8));
    }
}