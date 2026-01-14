import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:8080/transactions";

function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [paymentMode, setPaymentMode] = useState("");
  const [paymentProvider, setPaymentProvider] = useState("");
  const [merchantName, setMerchantName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const [merchants, setMerchants] = useState([]);

  useEffect(() => {
    fetchTransactions();
    fetchMerchants();
  }, []);

  const fetchTransactions = async (params = {}) => {
    try {
      setLoading(true);
      const res = await axios.get(API_BASE, { params });
      setTransactions(Array.isArray(res.data) ? res.data : []);
    } catch {
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchMerchants = async () => {
    try {
      const res = await axios.get(`${API_BASE}/merchants`);
      setMerchants(Array.isArray(res.data) ? res.data : []);
    } catch {
      setMerchants([]);
    }
  };

  const applyFilters = () => {
    const params = {};
    if (status) params.status = status;
    if (paymentMode) params.paymentMode = paymentMode;
    if (paymentProvider) params.paymentProvider = paymentProvider;
    if (merchantName) params.merchantName = merchantName;
    if (fromDate) params.fromDate = new Date(fromDate).toISOString();
    if (toDate) params.toDate = new Date(toDate).toISOString();
    fetchTransactions(params);
  };

  const handleSearch = async () => {
    if (!search.trim()) {
      fetchTransactions();
      return;
    }
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/search`, {
        params: { query: search }
      });
      setTransactions(Array.isArray(res.data) ? res.data : []);
    } catch {
      setTransactions([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d) => (d ? new Date(d).toLocaleString() : "-");

  return (
    <div className="app-container">
      <div className="filters">
        <input
          placeholder="Search by TXN ID or Email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="SUCCESS">SUCCESS</option>
          <option value="FAILED">FAILED</option>
          <option value="PENDING">PENDING</option>
        </select>

        <select
          value={paymentMode}
          onChange={(e) => {
            setPaymentMode(e.target.value);
            setPaymentProvider("");
          }}
        >
          <option value="">All Modes</option>
          <option value="UPI">UPI</option>
          <option value="CARD">CARD</option>
        </select>

        <select
          value={paymentProvider}
          disabled={!paymentMode}
          onChange={(e) => setPaymentProvider(e.target.value)}
        >
          <option value="">All Providers</option>
          {paymentMode === "UPI" && (
            <>
              <option value="TimePay">TimePay</option>
              <option value="GPay">GPay</option>
              <option value="PhonePe">PhonePe</option>
              <option value="Paytm">Paytm</option>
              <option value="BHIM">BHIM</option>
            </>
          )}
          {paymentMode === "CARD" && (
            <>
              <option value="Credit Card">Credit Card</option>
              <option value="Debit Card">Debit Card</option>
            </>
          )}
        </select>

        <select
          value={merchantName}
          onChange={(e) => setMerchantName(e.target.value)}
        >
          <option value="">All Merchants</option>
          {merchants.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <input type="datetime-local" value={fromDate} onChange={(e) => setFromDate(e.target.value)} />
        <input type="datetime-local" value={toDate} onChange={(e) => setToDate(e.target.value)} />

        <button onClick={applyFilters}>Apply Filters</button>
      </div>

      {loading && <p>Loading...</p>}

      <table className="transaction-table">
        <thead>
          <tr>
            <th>TXN</th>
            <th>Email</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Refund</th>
            <th>Chargeback</th>
            <th>Mode</th>
            <th>Provider</th>
            <th>Merchant</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {!loading && transactions.length === 0 && (
            <tr><td colSpan="10">No records</td></tr>
          )}
          {transactions.map((t) => (
            <tr key={t.transactionId}>
              <td>{t.transactionId}</td>
              <td>{t.customerEmail}</td>
              <td>{t.amount}</td>
              <td><span className={`status ${t.status?.toLowerCase()}`}>{t.status}</span></td>
              <td>{t.refundStatus}</td>
              <td>{t.chargeback ? "YES" : "NO"}</td>
              <td>{t.paymentMode}</td>
              <td>{t.paymentProvider}</td>
              <td>{t.merchantName}</td>
              <td>{formatDate(t.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionsPage;
