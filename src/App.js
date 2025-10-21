import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  // Ana state'ler
  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState({
    // Faturalar
    su: 0,
    dogalgaz: 0,
    elektrik: 0,
    aidat: 0,
    telefon: 0,
    internet: 0,
    benzin: 0,
    // Alışveriş
    haftalikAlisveris: 0,
    aylikAlisveris: 0,
    // Harçlıklar
    enesHarcilik: 0,
    eyupHarcilik: 0
  });

  // localStorage'dan veri yükleme
  useEffect(() => {
    const savedIncome = localStorage.getItem('gelir-gider-income');
    const savedExpenses = localStorage.getItem('gelir-gider-expenses');
    
    if (savedIncome) {
      setIncome(parseFloat(savedIncome));
    }
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
  }, []);

  // Veri değiştiğinde localStorage'a kaydetme
  useEffect(() => {
    localStorage.setItem('gelir-gider-income', income.toString());
    localStorage.setItem('gelir-gider-expenses', JSON.stringify(expenses));
  }, [income, expenses]);

  // Hesaplama fonksiyonları
  const calculateFaturaTotal = () => {
    return expenses.su + expenses.dogalgaz + expenses.elektrik + 
           expenses.aidat + expenses.telefon + expenses.internet + expenses.benzin;
  };

  const calculateAlisverisTotal = () => {
    return expenses.haftalikAlisveris + expenses.aylikAlisveris;
  };

  const calculateHarcilikTotal = () => {
    return expenses.enesHarcilik + expenses.eyupHarcilik;
  };

  const calculateTotalExpenses = () => {
    return calculateFaturaTotal() + calculateAlisverisTotal() + calculateHarcilikTotal();
  };

  const calculateRemainingBudget = () => {
    return income - calculateTotalExpenses();
  };

  // Input değişikliklerini handle etme
  const handleIncomeChange = (e) => {
    setIncome(parseFloat(e.target.value) || 0);
  };

  const handleExpenseChange = (key, value) => {
    setExpenses(prev => ({
      ...prev,
      [key]: parseFloat(value) || 0
    }));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Gelir-Gider Takip</h1>
        <p>Modern ve interaktif bütçe yönetimi</p>
      </header>

      <main className="app-main">
        {/* Gelir Girişi */}
        <section className="income-section">
          <h2>📈 Aylık Gelir</h2>
          <div className="input-group">
            <label htmlFor="income">Gelir Miktarı (₺):</label>
            <input
              id="income"
              type="number"
              value={income}
              onChange={handleIncomeChange}
              placeholder="0"
              min="0"
              step="0.01"
            />
          </div>
        </section>

        {/* Gider Tablosu */}
        <section className="expenses-section">
          <h2>📊 Gider Detayları</h2>
          
          {/* Faturalar */}
          <div className="expense-category">
            <h3>🏠 Faturalar</h3>
            <div className="expense-grid">
              <div className="expense-item">
                <label>Su</label>
                <input
                  type="number"
                  value={expenses.su}
                  onChange={(e) => handleExpenseChange('su', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="expense-item">
                <label>Doğalgaz</label>
                <input
                  type="number"
                  value={expenses.dogalgaz}
                  onChange={(e) => handleExpenseChange('dogalgaz', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="expense-item">
                <label>Elektrik</label>
                <input
                  type="number"
                  value={expenses.elektrik}
                  onChange={(e) => handleExpenseChange('elektrik', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="expense-item">
                <label>Aidat</label>
                <input
                  type="number"
                  value={expenses.aidat}
                  onChange={(e) => handleExpenseChange('aidat', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="expense-item">
                <label>Telefon</label>
                <input
                  type="number"
                  value={expenses.telefon}
                  onChange={(e) => handleExpenseChange('telefon', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="expense-item">
                <label>İnternet</label>
                <input
                  type="number"
                  value={expenses.internet}
                  onChange={(e) => handleExpenseChange('internet', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="expense-item">
                <label>Benzin</label>
                <input
                  type="number"
                  value={expenses.benzin}
                  onChange={(e) => handleExpenseChange('benzin', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>
            <div className="category-total">
              <strong>Fatura Toplamı: ₺{calculateFaturaTotal().toFixed(2)}</strong>
            </div>
          </div>

          {/* Alışveriş */}
          <div className="expense-category">
            <h3>🛒 Alışveriş</h3>
            <div className="expense-grid">
              <div className="expense-item">
                <label>Haftalık Alışveriş</label>
                <input
                  type="number"
                  value={expenses.haftalikAlisveris}
                  onChange={(e) => handleExpenseChange('haftalikAlisveris', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="expense-item">
                <label>Aylık Alışveriş</label>
                <input
                  type="number"
                  value={expenses.aylikAlisveris}
                  onChange={(e) => handleExpenseChange('aylikAlisveris', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>
            <div className="category-total">
              <strong>Alışveriş Toplamı: ₺{calculateAlisverisTotal().toFixed(2)}</strong>
            </div>
          </div>

          {/* Harçlıklar */}
          <div className="expense-category">
            <h3>👥 Harçlıklar</h3>
            <div className="expense-grid">
              <div className="expense-item">
                <label>Enes Harçlığı</label>
                <input
                  type="number"
                  value={expenses.enesHarcilik}
                  onChange={(e) => handleExpenseChange('enesHarcilik', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
              <div className="expense-item">
                <label>Eyüp Harçlığı</label>
                <input
                  type="number"
                  value={expenses.eyupHarcilik}
                  onChange={(e) => handleExpenseChange('eyupHarcilik', e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>
            <div className="category-total">
              <strong>Harçlık Toplamı: ₺{calculateHarcilikTotal().toFixed(2)}</strong>
            </div>
          </div>
        </section>

        {/* Özet */}
        <section className="summary-section">
          <h2>📋 Özet</h2>
          <div className="summary-grid">
            <div className="summary-item">
              <span className="summary-label">Toplam Gelir:</span>
              <span className="summary-value income">₺{income.toFixed(2)}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Toplam Gider:</span>
              <span className="summary-value expense">₺{calculateTotalExpenses().toFixed(2)}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Kalan Bütçe:</span>
              <span className={`summary-value ${calculateRemainingBudget() >= 0 ? 'positive' : 'negative'}`}>
                ₺{calculateRemainingBudget().toFixed(2)}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>💡 Verileriniz tarayıcınızda güvenle saklanır</p>
      </footer>
    </div>
  );
}

export default App;
