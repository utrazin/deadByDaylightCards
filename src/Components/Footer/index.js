import "./Footer.css";

import SocialMidia from '../SocialMidia';

const Footer = () => {
  const socialMidias = [
    {
      name: 'Instagram',
      icon: 'fa-instagram',
      url: 'https://www.instagram.com/eenzodutra/'
    },
    {
      name: 'Github',
      icon: 'fa-github',
      url: 'https://github.com/utrazin'
    },
    {
      name: 'Linkedin',
      icon: 'fa-linkedin',
      url: 'https://www.linkedin.com/in/enzo-dutra/'
    }
  ];

  return(
    <footer className="footer">
      <div className="socialMidias">
        {
          socialMidias.map(socialMidia =>
            <SocialMidia 
            icon={socialMidia.icon}
            url={socialMidia.url}
            />
          )
        }
      </div>
      <h2>Enzo Dutra</h2>
    </footer>
  );
}

export default Footer;