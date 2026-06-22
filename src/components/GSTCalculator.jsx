import React, { useState, useEffect } from 'react';
import { Copy, RefreshCw, Share2, Check } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import './GSTCalculator.css';

const GST_RATES = [3, 5, 12, 18, 28];

const GSTCalculator = () => {
  const [amount, setAmount] = useState('');
  const [mode, setMode] = useState('exclusive'); // 'exclusive' or 'inclusive'
  const [rate, setRate] = useState(18);
  
  const [results, setResults] = useState({
    originalAmount: 0,
    gstAmount: 0,
    totalAmount: 0
  });

  const [history, setHistory] = useState([]);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Load history on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('gstHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Calculate whenever inputs change
  useEffect(() => {
    calculateGST(amount, mode, rate);
  }, [amount, mode, rate]);

  const calculateGST = (val, calcMode, gstRate) => {
    const numAmount = parseFloat(val);
    if (isNaN(numAmount) || numAmount <= 0) {
      setResults({ originalAmount: 0, gstAmount: 0, totalAmount: 0 });
      return;
    }

    let original, gst, total;

    if (calcMode === 'exclusive') {
      // Amount entered is WITHOUT GST
      original = numAmount;
      gst = (numAmount * gstRate) / 100;
      total = original + gst;
    } else {
      // Amount entered is WITH GST
      total = numAmount;
      gst = total - (total * (100 / (100 + gstRate)));
      original = total - gst;
    }

    setResults({
      originalAmount: original,
      gstAmount: gst,
      totalAmount: total
    });
  };

  const handleAmountChange = (e) => {
    // Only allow numbers and decimal point
    const value = e.target.value.replace(/[^0-9.]/g, '');
    
    // Prevent multiple decimals
    if ((value.match(/\./g) || []).length > 1) return;
    
    setAmount(value);
  };

  const saveToHistory = () => {
    if (!amount || parseFloat(amount) <= 0) return;

    const newRecord = {
      id: Date.now(),
      mode,
      rate,
      amount: parseFloat(amount),
      ...results,
      date: new Date().toLocaleString()
    };

    const updatedHistory = [newRecord, ...history].slice(0, 5); // Keep last 5
    setHistory(updatedHistory);
    localStorage.setItem('gstHistory', JSON.stringify(updatedHistory));
  };

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleCopy = () => {
    const textToCopy = `
GST Calculation Details:
Mode: GST ${mode === 'exclusive' ? 'Exclusive' : 'Inclusive'}
Rate: ${rate}%
Original Amount: ${formatCurrency(results.originalAmount)}
GST Amount: ${formatCurrency(results.gstAmount)}
Total Amount: ${formatCurrency(results.totalAmount)}
    `.trim();

    navigator.clipboard.writeText(textToCopy).then(() => {
      triggerToast('Results copied to clipboard!');
      saveToHistory();
    });
  };

  const handleShare = async () => {
    const shareData = {
      title: 'GST Calculation',
      text: `GST ${mode === 'exclusive' ? 'Exclusive' : 'Inclusive'} at ${rate}%\nOriginal: ${formatCurrency(results.originalAmount)}\nGST: ${formatCurrency(results.gstAmount)}\nTotal: ${formatCurrency(results.totalAmount)}`,
    };
    
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        saveToHistory();
      } else {
        handleCopy();
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleReset = () => {
    setAmount('');
    setMode('exclusive');
    setRate(18);
  };

  return (
    <section className="calculator-section container animate-fade-in" style={{animationDelay: '0.1s'}}>
      <div className="calculator-grid">
        
        {/* Controls Card */}
        <div className="calculator-controls glass-card">
          <div className="control-group">
            <label>Amount (₹)</label>
            <input 
              type="text" 
              value={amount} 
              onChange={handleAmountChange} 
              placeholder="Enter amount e.g. 1000"
              className="amount-input"
            />
          </div>

          <div className="control-group">
            <label>Calculation Mode</label>
            <div className="mode-toggle">
              <button 
                className={`mode-btn ${mode === 'exclusive' ? 'active' : ''}`}
                onClick={() => setMode('exclusive')}
              >
                Add GST (+Exclusive)
              </button>
              <button 
                className={`mode-btn ${mode === 'inclusive' ? 'active' : ''}`}
                onClick={() => setMode('inclusive')}
              >
                Remove GST (-Inclusive)
              </button>
            </div>
          </div>

          <div className="control-group">
            <label>GST Rate</label>
            <div className="rate-grid">
              {GST_RATES.map((r) => (
                <button
                  key={r}
                  className={`rate-card ${rate === r ? 'active' : ''}`}
                  onClick={() => setRate(r)}
                >
                  {r}%
                </button>
              ))}
            </div>
          </div>

          <button className="reset-btn" onClick={handleReset}>
            <RefreshCw size={18} /> Reset Calculator
          </button>
        </div>

        {/* Results Card */}
        <div className="calculator-results glass-card">
          <h3 className="results-title">Calculation Details</h3>
          
          <div className="results-display">
            <div className="result-item">
              <span className="result-label">Original Amount</span>
              <span className="result-value">{formatCurrency(results.originalAmount)}</span>
            </div>
            
            <div className="result-item highlight">
              <span className="result-label">GST Amount ({rate}%)</span>
              <span className="result-value">{formatCurrency(results.gstAmount)}</span>
            </div>
            
            <div className="result-item total">
              <span className="result-label">Total Amount</span>
              <span className="result-value text-gradient">{formatCurrency(results.totalAmount)}</span>
            </div>
          </div>

          <div className="results-actions">
            <button className="action-btn copy-btn" onClick={handleCopy}>
              <Copy size={18} /> Copy Result
            </button>
            <button className="action-btn share-btn" onClick={handleShare}>
              <Share2 size={18} /> Share
            </button>
          </div>

          {/* History Section */}
          {history.length > 0 && (
            <div className="history-section">
              <h4>Recent Calculations</h4>
              <div className="history-list">
                {history.map(item => (
                  <div key={item.id} className="history-item">
                    <div className="history-info">
                      <span className="history-amount">{formatCurrency(item.totalAmount)}</span>
                      <span className="history-meta">{item.rate}% {item.mode === 'exclusive' ? 'Excl' : 'Incl'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className={`toast ${showToast ? 'show' : ''}`}>
        <Check size={18} />
        {toastMessage}
      </div>
    </section>
  );
};

export default GSTCalculator;
