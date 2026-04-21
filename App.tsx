import React, { useState, useEffect } from 'react';
import { PlusCircle, MinusCircle, Trash2, Wallet, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: 'in' | 'out';
  date: string;
}

export default function CashBook() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('cashbook_data');
    if (saved) setTransactions(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('cashbook_data', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (type: 'in' | 'out') => {
    if (!desc || !amount) return;
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      description: desc,
      amount: parseFloat(amount),
      type,
      date: new Date().toLocaleDateString(),
    };
    setTransactions([newTransaction, ...transactions]);
    setDesc('');
    setAmount('');
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const balance = transactions.reduce((acc, t) => 
    t.type === 'in' ? acc + t.amount : acc - t.amount, 0);

  return (
    <div className="max-w-md mx-auto p-6 bg-gray-50 min-h-screen font-sans">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2"><Wallet /> Cash Book</h1>
        <div className="mt-4 p-6 bg-blue-600 rounded-xl text-white shadow-lg">
          <p className="text-sm opacity-80">Current Balance</p>
          <h2 className="text-3xl font-bold">${balance.toFixed(2)}</h2>
        </div>
      </header>

      <div className="space-y-4 mb-8">
        <input 
          type="text" 
          placeholder="Description" 
          className="w-full p-3 rounded-lg border border-gray-300 outline-none"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
        <input 
          type="number" 
          placeholder="Amount" 
          className="w-full p-3 rounded-lg border border-gray-300 outline-none"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <div className="flex gap-4">
          <button onClick={() => addTransaction('in')} className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600">
            <ArrowUpCircle size={20} /> In
          </button>
          <button onClick={() => addTransaction('out')} className="flex-1 flex items-center justify-center gap-2 bg-red-500 text-white py-3 rounded-lg hover:bg-red-600">
            <ArrowDownCircle size={20} /> Out
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {transactions.map(t => (
          <div key={t.id} className="flex items-center justify-between p-4 bg-white rounded-lg shadow-sm border border-gray-100">
            <div>
              <p className="font-medium">{t.description}</p>
              <p className="text-xs text-gray-400">{t.date}</p>
            </div>
            <div className="flex items-center gap-4">
              <span className={`font-bold ${t.type === 'in' ? 'text-green-600' : 'text-red-600'}`}>
                {t.type === 'in' ? '+' : '-'}${t.amount.toFixed(2)}
              </span>
              <button onClick={() => deleteTransaction(t.id)} className="text-gray-400 hover:text-red-500"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}