import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Payments = () => {
  const [paymentMethods, setPaymentMethods] = useState([
    { 
      id: 1, 
      type: 'Visa', 
      last4: '1234', 
      expiry: '12/26',
      isDefault: true,
      cardholderName: 'John Doe'
    },
    { 
      id: 2, 
      type: 'MasterCard', 
      last4: '5678', 
      expiry: '09/25',
      isDefault: false,
      cardholderName: 'John Doe'
    },
  ]);

  const [transactions] = useState([
    {
      id: 1,
      date: '2024-01-14',
      description: 'Order ORD-2024-003',
      amount: -45.00,
      type: 'purchase',
      status: 'completed'
    },
    {
      id: 2,
      date: '2024-01-12',
      description: 'Order ORD-2024-002',
      amount: -80.00,
      type: 'purchase',
      status: 'completed'
    },
    {
      id: 3,
      date: '2024-01-10',
      description: 'Order ORD-2024-001',
      amount: -120.00,
      type: 'purchase',
      status: 'completed'
    },
    {
      id: 4,
      date: '2024-01-08',
      description: 'Refund for ORD-2023-999',
      amount: 95.00,
      type: 'refund',
      status: 'completed'
    }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [newPaymentMethod, setNewPaymentMethod] = useState({
    type: 'Visa',
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardholderName: '',
    isDefault: false
  });

  const handleAddPaymentMethod = (e) => {
    e.preventDefault();
    const paymentMethod = {
      id: Date.now(),
      type: newPaymentMethod.type,
      last4: newPaymentMethod.cardNumber.slice(-4),
      expiry: newPaymentMethod.expiry,
      isDefault: newPaymentMethod.isDefault,
      cardholderName: newPaymentMethod.cardholderName
    };
    
    if (newPaymentMethod.isDefault) {
      setPaymentMethods(paymentMethods.map(pm => ({ ...pm, isDefault: false })));
    }
    
    setPaymentMethods([...paymentMethods, paymentMethod]);
    setNewPaymentMethod({
      type: 'Visa',
      cardNumber: '',
      expiry: '',
      cvv: '',
      cardholderName: '',
      isDefault: false
    });
    setShowAddForm(false);
    toast.success('Payment method added successfully!');
  };

  const handleDeletePaymentMethod = (id) => {
    if (window.confirm('Are you sure you want to delete this payment method?')) {
      setPaymentMethods(paymentMethods.filter(pm => pm.id !== id));
      toast.success('Payment method deleted successfully!');
    }
  };

  const handleSetDefault = (id) => {
    setPaymentMethods(paymentMethods.map(pm => ({
      ...pm,
      isDefault: pm.id === id
    })));
    toast.success('Default payment method updated!');
  };

  const getCardIcon = (type) => {
    switch (type) {
      case 'Visa': return '💳';
      case 'MasterCard': return '💳';
      case 'American Express': return '💳';
      default: return '💳';
    }
  };

  const getTransactionIcon = (type) => {
    return type === 'purchase' ? '🛒' : '💰';
  };

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Payment Methods</h1>
          <p className="text-xl text-gray-600">Manage your saved payment methods and view transaction history.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Payment Methods */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold text-gray-900">Saved Payment Methods</h2>
              <button 
                onClick={() => setShowAddForm(!showAddForm)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {showAddForm ? 'Cancel' : 'Add New Method'}
              </button>
            </div>

            {/* Add Payment Method Form */}
            {showAddForm && (
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Add New Payment Method</h3>
                <form onSubmit={handleAddPaymentMethod} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Type</label>
                      <select
                        value={newPaymentMethod.type}
                        onChange={(e) => setNewPaymentMethod({...newPaymentMethod, type: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="Visa">Visa</option>
                        <option value="MasterCard">MasterCard</option>
                        <option value="American Express">American Express</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                      <input
                        type="text"
                        value={newPaymentMethod.cardNumber}
                        onChange={(e) => setNewPaymentMethod({...newPaymentMethod, cardNumber: e.target.value})}
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                      <input
                        type="text"
                        value={newPaymentMethod.expiry}
                        onChange={(e) => setNewPaymentMethod({...newPaymentMethod, expiry: e.target.value})}
                        placeholder="MM/YY"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                      <input
                        type="text"
                        value={newPaymentMethod.cvv}
                        onChange={(e) => setNewPaymentMethod({...newPaymentMethod, cvv: e.target.value})}
                        placeholder="123"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                    <div className="flex items-end">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={newPaymentMethod.isDefault}
                          onChange={(e) => setNewPaymentMethod({...newPaymentMethod, isDefault: e.target.checked})}
                          className="rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Set as default</span>
                      </label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      value={newPaymentMethod.cardholderName}
                      onChange={(e) => setNewPaymentMethod({...newPaymentMethod, cardholderName: e.target.value})}
                      placeholder="John Doe"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                    >
                      Add Payment Method
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Saved Payment Methods */}
            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div key={method.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{getCardIcon(method.type)}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-gray-900">{method.type} ending in {method.last4}</h3>
                          {method.isDefault && (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">
                          {method.cardholderName} • Expires {method.expiry}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {!method.isDefault && (
                        <button
                          onClick={() => handleSetDefault(method.id)}
                          className="text-blue-600 hover:text-blue-800 text-sm"
                        >
                          Set Default
                        </button>
                      )}
                      <button
                        onClick={() => handleDeletePaymentMethod(method.id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction History */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-900">Transaction History</h2>
            
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <span className="text-xl">{getTransactionIcon(transaction.type)}</span>
                      <div>
                        <h3 className="font-medium text-gray-900">{transaction.description}</h3>
                        <p className="text-sm text-gray-600">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-semibold ${
                        transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                        transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Statistics */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Payment Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    ${Math.abs(transactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0)).toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600">Total Spent</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    ${transactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
                  </div>
                  <div className="text-sm text-gray-600">Total Refunds</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-12 bg-blue-50 rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Secure Payment Processing</h3>
          <p className="text-gray-600 mb-6">
            All payment information is encrypted and securely processed. We never store your full card details.
          </p>
          <div className="flex justify-center space-x-4">
            <img src="/Images/VISA.png" alt="VISA" className="h-8 w-auto" />
            <img src="/Images/MASTER.png" alt="MASTER" className="h-8 w-auto" />
            <img src="/Images/PayPal.png" alt="PayPal" className="h-8 w-auto" />
            <img src="/Images/ApplePay.png" alt="ApplePay" className="h-8 w-auto" />
            <img src="/Images/G Pay.png" alt="G Pay" className="h-8 w-auto" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payments; 