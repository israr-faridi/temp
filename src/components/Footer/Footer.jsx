import { Link, NavLink } from 'react-router-dom'
import footerLogo from '../../assets/react.svg'

const Footer = () => {
    return (
        <>
            {/* <FooterForm /> */}
            <footer>
                <div className="container">
                    <div className="row">
                        <div className="col-12 col-md-6 col-lg-4">
                            <div className="footer-data">
                                <div className="footer-logo">
                                    <Link to={'/'}>
                                        <img className='img-fluid' src={footerLogo} alt="" />
                                    </Link>
                                </div>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.</p>
                                <div className="footer-icons">
                                    <Link to={''}><i className="ri-linkedin-fill"></i></Link>
                                    <Link to={''}><i className="ri-twitter-x-line"></i></Link>
                                    <Link to={''}><i className="ri-instagram-line"></i></Link>
                                    <Link to={''}><i className="ri-facebook-fill"></i></Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-md-6 col-lg-8">
                            <div className="footer-nav">
                                <div className="footer-nav-box">
                                    <h4>Quick Links</h4>
                                    <ul>
                                        <li><Link to={'/'}>Home</Link></li>
                                        <li><Link to={'/about'}>About Us</Link></li>
                                        <li><Link to={'/contact-us'}>Contact Us</Link></li>
                                    </ul>
                                </div>
                                <div className="footer-nav-box">
                                    <h4>Services</h4>
                                    <ul>
                                        <li><Link to={'/services/ebook-cover-design'}>eBook Cover Design</Link></li>
                                        <li><Link to={'/services/ebook-editing'}>eBook Editing</Link></li>
                                        <li><Link to={'/services/ebook-writng'}>eBook Writng</Link></li>
                                        <li><Link to={'/services/ebook-publishing'}>eBook Publishing</Link></li>
                                        <li><Link to={'/services/ebook-marketing'}>eBook Marketing</Link></li>
                                    </ul>
                                </div>
                                <div className="footer-nav-box">
                                    <h4>Genre</h4>
                                    <ul>
                                        <li><Link to={'/genre/autobiography'}>Autobiography</Link></li>
                                        <li><Link to={'/genre/business-book'}>Business Book</Link></li>
                                        <li><Link to={'/genre/childrens-book'}>Children’s Book</Link></li>
                                        <li><Link to={'/genre/fiction'}>Fiction</Link></li>
                                        <li><Link to={'/genre/mystery-book'}>Mystery Book</Link></li>
                                        <li><Link to={'/genre/non-fiction'}>Non Fiction</Link></li>
                                        <li><Link to={'/genre/novel'}>Novel</Link></li>
                                        <li><Link to={'/genre/self-help'}>Self Help</Link></li>
                                    </ul>
                                </div>
                                <div className="footer-nav-box">
                                    <h4>Contact Us</h4>
                                    <ul>
                                        <li><Link >Dummy</Link></li>
                                        <li><Link >(0000)00000-000</Link></li>
                                        <li><Link >xyz@addreess</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p><span>©</span> 2026 Lorem ipsum dolor sit amet, consectetur adipiscing elit Nulla facilisi.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer
