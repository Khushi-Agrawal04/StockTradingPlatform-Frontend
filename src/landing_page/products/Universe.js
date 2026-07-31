import React from 'react'
import { useNavigate } from 'react-router-dom';

function Universe() {
    const navigate = useNavigate();

    return (
        <div className='container text-center mt-5 mb-3 p-3'>
            <h5 className='mt-5 text-muted'>Want to know more about our technology stack? Check out the <a href='' style={{ textDecoration: 'none' }}>Zerodha.tech</a> blog.</h5>

            <div className='row mt-5 p-5'>
                <h1 className='fs-4 mb-4'>The Zerodha Universe</h1>
                <p className='text-muted'>Extend your trading and investment experience even further with our partner platforms</p>
            </div>

            <div className='row mt-5 mb-5'>
                <div className='col-4 '>
                    <img src='media\images\zerodhaFundhouse.png' className='universe-img' />
                    <p className='text-small text-muted'>Assest management</p>
                </div>

                <div className='col-4'>
                    <img src='media\images\sensibullLogo.svg' className='universe-img' />
                    <p className='text-small text-muted'>Options trading platform</p>
                </div>

                <div className='col-4'>
                    <img src='media\images\streakLogo.png' className='universe-img' />
                    <p className='text-small text-muted'>Algo & strategy platform</p>
                </div>



                <div className='col-4 mt-4'>
                    <img src='media/images/smallcaseLogo.png' className='universe-img' />
                    <p className='text-small text-muted'>Thematic investing platform</p>
                </div>

                <div className='col-4 mt-4'>
                    <img src='media\images\goldenpiLogo.png' className='universe-img' />
                    <p className='text-small text-muted'>Bond trading platform</p>
                </div>

                <div className='col-4 mt-4'>
                    <img src='media\images\dittoLogo.png' className='universe-img' />
                    <p className='text-small text-muted'>Insurance</p>
                </div>
            </div>
            <button 
                className='p-2 btn btn-primary fs-5 mb-5' 
                style={{width:"20%", margin: "0 auto"}}
                onClick={() => navigate('/signup')}
            >
                Sign up for free
            </button>
        </div>
    );
}

export default Universe;