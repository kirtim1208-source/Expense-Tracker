import React from 'react'

const Transaction = () => {
  return (
    <div>
      <h2>Add Transaction</h2>
      <form>
        <div>
            <button type='button'>Income</button>
             <button type='button'>Expense</button>
        </div>

        <div>
            <label>Title</label>
            <input type='text' placeholder='Enter Title'/>
        </div>

        <div>
            <label>Amount</label>
            <input type='number' placeholder='Enter amount'/>
        </div>

        <div>
            <label>Category</label>
              <select>
                <option>Food</option>
                <option>Shopping</option>
                <option>Travel</option>
                <option>Education</option>
                <option>Other</option>
              </select>
        </div>

        <div>
            <label>Date</label>
            <input type='date'/>
        </div>

        <div>
            <label>Description</label>
            <textarea placeholder='Enter Dscription'></textarea>
        </div>

        <button type='Submit'>Add Transaction</button>
      </form>
    </div>
  )
}

export default Transaction
