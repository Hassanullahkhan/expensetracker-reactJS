import { useState, useEffect } from "react";
import { FaMoneyBill, FaFolderOpen } from "react-icons/fa";

function App() {
  const [balance, setBalance] = useState(() => {
    //Load the balance from local storage or get the default value to 0.
    return parseFloat(localStorage.getItem("balance")) || 0;
  });

  const [transactions, setTransactions] = useState(() => {
    //Load transactions from local storage or get an empty array
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });

  const [message, setMessage] = useState("");

  // useEffect: Save balance & transactions to localStorage whenever they change

  useEffect(() => {
    localStorage.setItem("balance", balance);
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [balance, transactions]);

  // handlers

  // handle deposit

  const handledeposit = (e) => {
    e.preventDefault();

    const amount = parseFloat(e.target.amount.value);
    const description = e.target.description.value;

    if (!amount || amount <= 0) return;

    setBalance(balance + amount);
    setTransactions([
      ...transactions,
      {
        type: "deposit",
        amount,
        description,
        date: new Date().toLocaleDateString(),
      },
    ]);

    // Show the Message

    setMessage(`You deposited ${amount} $ to your account.`);
    setTimeout(() => {
      setMessage("");
    }, 2000);

    e.target.reset();
  };

  console.log(transactions);

  const handlewithdrawl = (e) => {
    e.preventDefault();

    const amount = parseFloat(e.target.amount.value);
    const description = e.target.description.value;

    if (!amount || amount <= 0) return;

    setBalance(balance - amount);
    setTransactions([
      ...transactions,
      {
        type: "withdrawl",
        amount,
        description,
        date: new Date().toLocaleDateString(),
      },
    ]);

    // Show the Message

    setMessage(`You withdrew the ${amount} $ from your account.`);
    setTimeout(() => {
      setMessage("");
    }, 2000);

    e.target.reset();
  };

  const handleClearTransactions = () => {
    if (window.confirm("Are You Sure?")) {
      setTransactions([]);
      setMessage("All Transactions have been cleared");
      setTimeout(() => setMessage(""), 4000);
    }
  };

  return (
    <div className="app">
      {/* GLOW EFFECT */}
      <div className="top">
        <div className="glow">
          <div className="glow-secondary"></div>
        </div>
      </div>

      <div className="container">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <h2>Manage Your Account</h2>

          <form onSubmit={handledeposit}>
            <h3>Deposit</h3>
            <input type="number" placeholder="Deposit Amount" name="amount" />
            <textarea
              placeholder="description .... "
              name="description"
            ></textarea>
            <button className="deposit-btn">Deposit</button>
          </form>

          <form onSubmit={handlewithdrawl}>
            <h3>Withdrawl</h3>
            <input type="number" placeholder="Withdrawl Amount" name="amount" />
            <textarea
              placeholder="description .... "
              name="description"
            ></textarea>
            <button className="withdrawl-btn">Withdrawl</button>
          </form>

          <button onClick={handleClearTransactions} className="clear-btn">
            Clear All Transactions
          </button>
        </aside>

        {/* MAIN */}

        <div className="main">
          <div className="main-header">
            <div className="balance">
              <FaMoneyBill className="icon" />
              <p>Your Current Account Balance</p>
              <h1>$ {balance.toLocaleString()}</h1>
            </div>

            <div className="message">
              <p>{message}</p>
            </div>
          </div>

          <div className="transactions">
            {transactions.length > 0 ? (
              transactions.map((transaction, index) => (
                <div
                  className={`transactions-box ${transaction.type}`}
                  key={index}
                >
                  <h2>
                    {transaction.type === "deposit" ? "Deposit" : "Withdrawl"}
                  </h2>
                  <p>
                    {transaction.type === "deposit"
                      ? `+ ${transaction.amount}`
                      : `- ${transaction.amount}`}{" "}
                    $
                  </p>
                  <p>
                    {transaction.description
                      ? transaction.description
                      : "Payment description"}
                  </p>
                  <p className="date">
                    {transaction.date
                      ? new Date(transaction.date).toLocaleString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "Date not available"}
                  </p>
                </div>
              ))
            ) : (
              <p className="no-transaction">
                <span>
                  <FaFolderOpen className="icon" />
                </span>
                You have no transactions
              </p>
            )}

            {/* <div className="transactions-box withdrawl">
              <h2>Withdrawl</h2>
              <p>- 100$</p>
              <p>Payment Description: Electric Bill</p>
              <p className="date">31.10.2022</p>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
