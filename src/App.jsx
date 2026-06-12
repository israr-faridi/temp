import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Pravicy from './pages/Pravicy'
import TermAndCondition from './pages/TermAndCondition'
import NotFound from './pages/NotFound'
import Service from './pages/Service'
import Genre from './pages/Genre'
import ThankYou from './pages/ThankYou'
import EbookCoverDesign from './pages/EbookCoverDesign'
import EbookEditing from './pages/EbookEditing'
import EbookWritng from './pages/EbookWritng'
import EbookPublishing from './pages/EbookPublishing'
import EbookMarketing from './pages/EbookMarketing'
import Autobiography from './pages/Autobiography'
import BusinessBook from './pages/BusinessBook'
import ChildrensBook from './pages/ChildrensBook'
import MysteryBook from './pages/MysteryBook'
import Fiction from './pages/Fiction'
import NonFiction from './pages/NonFiction'
import SelfHelp from './pages/SelfHelp'
import Novel from './pages/Novel'
import CustomNavbar from './components/Header/CustomNavbar'
import Footer from './components/Footer/Footer'
import Modal from 'react-bootstrap/Modal';
import CustomForm from './components/CustomForm/CustomForm'







const App = () => {

  const [showModal, setShowModal] = useState(false);
  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);
  return (

    <>
      <CustomNavbar onOpenModal={handleShow} />
      {/* Routes */}
      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route path={"/about"} element={<About />} />
        <Route path={"/contact"} element={<Contact />} />
        <Route path={"/pravicy"} element={<Pravicy />} />
        <Route path={"/service"} element={<Service />} />
        <Route path={"/genre"} element={<Genre />} />
        <Route path={"/term-and-condition"} element={<TermAndCondition />} />
        <Route path={"thank-you"} element={<ThankYou />} />
        <Route path={"*"} element={<NotFound />} />

        {/* Services */}
        <Route path={"/ebook-cover-design"} element={<EbookCoverDesign />} />
        <Route path={"/ebook-editing"} element={<EbookEditing />} />
        <Route path={"/ebook-writing"} element={<EbookWritng />} />
        <Route path={"/ebook-publishing"} element={<EbookPublishing />} />
        <Route path={"/ebook-marketing"} element={<EbookMarketing />} />
        {/* Genre */}
        <Route path={"/autobiography"} element={<Autobiography />} />
        <Route path={"/business-book"} element={<BusinessBook />} />
        <Route path={"/childrens-book"} element={<ChildrensBook />} />
        <Route path={"/fiction"} element={<Fiction />} />
        <Route path={"/mystery-book"} element={<MysteryBook />} />
        <Route path={"/non-fiction"} element={<NonFiction />} />
        <Route path={"/novel"} element={<Novel />} />
        <Route path={"/self-help"} element={<SelfHelp />} />

      </Routes>

      <Footer />



      
            {/* 3. The Shared Application Modal */}
            <Modal className='Mymodal' show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Get A Quote</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <CustomForm onCloseModal={handleClose} />
                </Modal.Body>

            </Modal>
    </>
  )
}

export default App
