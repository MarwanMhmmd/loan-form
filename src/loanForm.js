import './FormStyles.css';
import Modal from './Modal';
import { useState } from 'react';

export default function LoanForm() {
    const [erroressage, seterroressage]= useState(null);
    const[showModal,setshowModal]= useState(false);
    const [loanInputs, setLoanInputs]= useState({
        name:"",
        phoneNumber:"",
        age:"",
        isEmployee:false,
        salaryRang:"",
    });
    
    function handleFormSubmit (event) {
        seterroressage(null);
        event.preventDefault();
        const {age, phoneNumber} = loanInputs;
            if(age < 18 || age > 100) {
                seterroressage("the age not allowed")
            } else if (phoneNumber.length < 10 || phoneNumber.length > 12 ) {
                seterroressage("phone  Number Format Is incorrect")
            }
        setshowModal(true);
    }
const btnIsDisabled = 
loanInputs.name === "" || 
loanInputs.phoneNumber === "" ||
loanInputs.age === "";

let btnclasses = ""
if(btnIsDisabled){
    btnclasses="disabeld"
}


function handleDivClick() {
    if(showModal) {
        setshowModal(false);
    }
    
}

    return (
        <div 
        onClick={handleDivClick}
        className="flex"
        style={{flexDirection: 'column'}}>
            <form id='loan-form'
            className='flex'
            style={{flexDirection:'column'}}>
                <h1>Reaquested a Loan</h1>
                <hr />
                <label>Name:</label>
                <input 
                value={loanInputs.name} 
                onChange={(event) => {
                    setLoanInputs({...loanInputs , name: event.target.value})
                }} />

                <label>Phone Number:</label>
                <input  
                value={loanInputs.phoneNumber} 
                onChange={(event) => {
                    setLoanInputs({...loanInputs , phoneNumber: event.target.value})
                }}/>

                <label>Age:</label>
                <input 
                value={loanInputs.age} 
                onChange={(event) => {
                    setLoanInputs({...loanInputs , age: event.target.value})
                }}/>

                <label style={{marginTop: '30px'}}>Are you an employee?</label>
                <input  type='checkbox' 
                checked={loanInputs.isEmployee} 
                onChange={(event) => {
                    setLoanInputs({...loanInputs, isEmployee: event.target.checked})
                }}/>

                <label>Salary:</label>
                <select 
                value={loanInputs.salaryRang} 
                onChange={(event) => {
                    setLoanInputs({...loanInputs , salaryRang: event.target.value})
                }}>
                    <option>less than 500$</option>
                    <option>between 500$ to 200$</option>
                    <option>above 2000$</option>
                </select>


                <button
                className={btnclasses}
                onClick={handleFormSubmit} 
                disabled={btnIsDisabled} 
                id='submit-loan-button'>
                    submit
                    </button>

                </form>
            <Modal errorMessage={erroressage}  isVisible={showModal}/>
        </div>
    )
}