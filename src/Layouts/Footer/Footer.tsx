import { CTA_DATA, FOOTER_DATA } from "../../core/Constants"
import CTA from "../CTA/CTA"
import logo from '../../assets/icons/logo.png'
import './Footer.css'
import mail from '../../assets/icons/mail.png'
import mailBtn from '../../assets/icons/mailBtn.png'

const Footer = () => {
  return (
    <footer>
      <CTA title={CTA_DATA.title}
        description={CTA_DATA.description}
        path={CTA_DATA.path}
      />

      <div className="footer-section wrapper">
        <div className="footer-contact">
          <div className="footer-logo">
            <img src={logo} alt="" />
          </div>
          <div className="footer-email">
            <img src={mail} alt="" />
            <input type="email" name="email" id="" placeholder="Enter Your Email" />
            <img src={mailBtn} alt="" />
          </div>
        </div>
        <div className="footer-links">
          {FOOTER_DATA.map((item) => (
            <div className="footer-col" key={item.id}>
              <h3 className="col-title">
                {item.title}
              </h3>
              {item.links.map((link) => (
                <a href={link.path}>
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
