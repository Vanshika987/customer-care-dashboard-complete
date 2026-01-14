package com.example.dashboard.analytics;

public class RefundChargebackSummary {

    private long totalTransactions;
    private long refundCount;
    private long chargebackCount;

    public long getTotalTransactions() {
        return totalTransactions;
    }

    public void setTotalTransactions(long totalTransactions) {
        this.totalTransactions = totalTransactions;
    }

    public long getRefundCount() {
        return refundCount;
    }

    public void setRefundCount(long refundCount) {
        this.refundCount = refundCount;
    }

    public long getChargebackCount() {
        return chargebackCount;
    }

    public void setChargebackCount(long chargebackCount) {
        this.chargebackCount = chargebackCount;
    }
}
