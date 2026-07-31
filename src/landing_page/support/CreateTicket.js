import React from 'react'

function CreateTicket() {
    return (
        <div className='container'>
            
            <div className='row p-5 mt-5 mb-5'>
                <h2 className='fs-2'>
                    To create a ticket, select a relevant topic
                </h2>
            </div>

            <div className='row'>
                <div className='col-4 p-5'>
                    <h4 className='fs-3 mb-5 p-1 d-flex align-items-center gap-2'>
                        <i className="fa-solid fa-circle-plus"></i>
                        Account Opening
                    </h4>
                    <div className="mt-3">
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Resident individual</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Minor</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Non Resident Indian (NRI)</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Company, Partnership, HUF and LLP</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Glossary</a>
                    </div>

                    <h4 className='fs-3 mt-5 d-flex align-items-center gap-2'>
                        <i class="fa-regular fa-circle-user"></i>
                        Your Zerodha Account
                    </h4>
                    <div className="mt-3">
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Your Profile</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Account modification</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Client Master Report (CMR) and Depository Participate (DP)</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Nomination</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Transfer and conversion of securities</a>
                    </div>
                </div>

                <div className='col-4 p-5'>
                    <h4 className='fs-3 d-flex align-items-center gap-2'>
                        <i className="fa-regular fa-pen-to-square"></i>
                        Kite
                    </h4>
                    <div className="mt-3">
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>IPO</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Trading FAQs</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Margin Trading Facility (MTF) and Margins</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Charts and orders</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Alerts and Nudges</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>General</a>
                    </div>

                    <h4 className='fs-3 mt-5 d-flex align-items-center gap-2'>
                        <i class="fa-solid fa-indian-rupee-sign"></i>
                        Funds
                    </h4>
                    <div className="mt-3">
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Add money</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>withdraw money</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Add bank accounts</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>eMandates</a>
                    </div>
                </div>

                <div className='col-4 p-5'>
                    <h4 className='fs-3 d-flex align-items-center gap-2'>
                        <i className="fa-regular fa-circle-dot"></i>
                        console
                    </h4>
                    <div className="mt-3">
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Profile</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Corporate actions</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Funds statement</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Reports</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Profile</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Segments</a>
                    </div>

                    <h4 className='fs-3 mt-5 d-flex align-items-center gap-2'>
                        <i className="fa-solid fa-coins"></i>
                        Coin
                    </h4>
                    <div className="mt-3">
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Mutual funds</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>National Pension Scheme (NPS)</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Fixed Deposit (FD)</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Features on coin</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>Payments and Orders</a>
                        <a href='' className="d-block" style={{ textDecoration: "none", lineHeight: "2.5" }}>General</a>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default CreateTicket;