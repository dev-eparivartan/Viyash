import React from 'react';
import SecHeading from '../../../../../components/SecHeading/SecHeading';
import './Services.css';
import cdmoScientistsImg from './assets/image-1.webp';

const statCardsData = [
  {
    id: 1,
    value: '15',
    title: 'Partners',
    tag: 'Global CDMO partnerships',
    color: '#003D7A',
    iconBg: '#EEF4FF',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <g clipPath="url(#clip0_1654_7269)">
          <path d="M23.8399 10.1158L21.4474 5.32897C21.3592 5.15278 21.2372 4.99568 21.0884 4.86664C20.9395 4.7376 20.7667 4.63915 20.5798 4.5769C20.3929 4.51465 20.1955 4.48984 19.999 4.50387C19.8025 4.51789 19.6107 4.57049 19.4345 4.65866L17.103 5.82397L12.1914 4.5246C12.0654 4.4918 11.9331 4.4918 11.807 4.5246L6.89548 5.82397L4.56391 4.65866C4.38774 4.57049 4.19593 4.51789 3.99942 4.50387C3.80292 4.48984 3.60558 4.51465 3.41867 4.5769C3.23175 4.63915 3.05894 4.7376 2.91008 4.86664C2.76122 4.99568 2.63924 5.15278 2.5511 5.32897L0.158602 10.1149C0.0704354 10.2911 0.0178362 10.4829 0.00380791 10.6794C-0.0102204 10.8759 0.0145969 11.0732 0.0768426 11.2602C0.139088 11.4471 0.237543 11.6199 0.366585 11.7687C0.495626 11.9176 0.652726 12.0396 0.828914 12.1277L3.36016 13.3943L8.56235 17.1096C8.63901 17.1641 8.72517 17.2039 8.81641 17.2268L14.8164 18.7268C14.9421 18.7583 15.0737 18.7567 15.1986 18.7222C15.3235 18.6877 15.4373 18.6215 15.5289 18.5299L20.6917 13.3662L23.1686 12.1277C23.5242 11.9497 23.7945 11.6378 23.9202 11.2605C24.0459 10.8833 24.0167 10.4716 23.8389 10.1158H23.8399ZM18.6939 13.2443L15.468 10.6605C15.3235 10.5448 15.1412 10.4866 14.9564 10.4972C14.7715 10.5077 14.5971 10.5863 14.4667 10.7177C12.797 12.3996 10.9361 12.1868 9.74923 11.4368L13.803 7.49928H16.7852L19.3361 12.6002L18.6939 13.2443ZM3.89266 5.99928L5.81173 6.95741L3.41454 11.7433L1.49923 10.7862L3.89266 5.99928ZM14.7677 17.1677L9.31985 15.8065L4.70735 12.5121L7.33235 7.2621L11.9992 6.02553L12.918 6.26835L8.69923 10.3633L8.69173 10.3718C8.53292 10.5306 8.4118 10.723 8.33731 10.9349C8.26281 11.1468 8.23684 11.3727 8.26132 11.5959C8.28579 11.8192 8.36009 12.0341 8.47872 12.2248C8.59735 12.4155 8.75729 12.5771 8.94673 12.6977C10.8742 13.9287 13.2002 13.729 15.032 12.229L17.6242 14.3112L14.7677 17.1677ZM20.5802 11.7424L18.1877 6.96116L20.1058 5.99928L22.4992 10.7862L20.5802 11.7424ZM12.3536 20.4302C12.3131 20.5923 12.2196 20.7362 12.088 20.8392C11.9563 20.9421 11.7941 20.9981 11.627 20.9983C11.5654 20.9983 11.504 20.9907 11.4442 20.9758L7.53767 19.999C7.44629 19.9764 7.36006 19.9367 7.2836 19.8818L4.81329 18.1174C4.6614 17.9981 4.56136 17.8249 4.53401 17.6337C4.50666 17.4426 4.55411 17.2482 4.66647 17.0911C4.77883 16.9341 4.94745 16.8264 5.13721 16.7906C5.32697 16.7547 5.52324 16.7934 5.68516 16.8987L8.03923 18.5805L11.8117 19.5218C12.0047 19.57 12.1705 19.693 12.2728 19.8635C12.3752 20.034 12.4056 20.2382 12.3574 20.4312L12.3536 20.4302Z" fill="#003D7A"/>
        </g>
        <defs>
          <clipPath id="clip0_1654_7269">
            <rect width="24" height="24" fill="white"/>
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    id: 2,
    value: '28+',
    title: 'Projects',
    tag: 'Active development projects',
    color: '#259AD0',
    iconBg: '#E0F2FE',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M20.985 4.41812C20.9628 4.05243 20.8075 3.70751 20.5484 3.44845C20.2894 3.18939 19.9445 3.03409 19.5788 3.01187C18.3994 2.94156 15.3853 3.04937 12.8841 5.54968L12.4388 6.00062H6.97033C6.77259 5.99951 6.5766 6.03772 6.39377 6.11304C6.21093 6.18837 6.0449 6.29929 5.90533 6.43937L2.6897 9.65687C2.4925 9.85394 2.35412 10.1021 2.29009 10.3734C2.22606 10.6448 2.23893 10.9286 2.32724 11.193C2.41555 11.4575 2.57581 11.6921 2.79003 11.8705C3.00425 12.0489 3.26396 12.1641 3.54001 12.2031L7.14658 12.7066L11.2913 16.8512L11.7947 20.4597C11.8334 20.7357 11.9486 20.9955 12.1272 21.2095C12.3058 21.4236 12.5407 21.5834 12.8053 21.6709C12.9595 21.7224 13.1209 21.7487 13.2835 21.7487C13.4802 21.7491 13.6752 21.7105 13.857 21.6352C14.0388 21.5599 14.2039 21.4494 14.3428 21.31L17.5603 18.0944C17.7004 17.9548 17.8113 17.7888 17.8867 17.6059C17.962 17.4231 18.0002 17.2271 17.9991 17.0294V11.5609L18.4463 11.1137C20.9475 8.61249 21.0553 5.59843 20.985 4.41812ZM6.97033 7.50062H10.9388L7.23283 11.2056L3.74908 10.72L6.97033 7.50062ZM13.9463 6.61468C14.6669 5.88956 15.5341 5.32656 16.4897 4.96329C17.4453 4.60002 18.4674 4.44484 19.4878 4.50812C19.5535 5.52904 19.4 6.5522 19.0374 7.50884C18.6749 8.46548 18.1118 9.33343 17.386 10.0544L11.9991 15.4394L8.56033 12.0006L13.9463 6.61468ZM16.4991 17.0294L13.2806 20.2506L12.7941 16.7659L16.4991 13.0609V17.0294ZM9.54658 17.92C9.1247 18.8444 7.71376 21.0006 3.74908 21.0006C3.55016 21.0006 3.3594 20.9216 3.21875 20.781C3.07809 20.6403 2.99908 20.4495 2.99908 20.2506C2.99908 16.2859 5.15533 14.875 6.0797 14.4522C6.16933 14.4113 6.26613 14.3885 6.36458 14.385C6.46302 14.3816 6.56119 14.3975 6.65346 14.432C6.74574 14.4665 6.83033 14.5188 6.90239 14.5859C6.97445 14.6531 7.03258 14.7338 7.07345 14.8234C7.11433 14.9131 7.13715 15.0099 7.14061 15.1083C7.14407 15.2068 7.12811 15.3049 7.09364 15.3972C7.05917 15.4895 7.00685 15.5741 6.93969 15.6461C6.87253 15.7182 6.79183 15.7763 6.7022 15.8172C6.09939 16.0919 4.76908 16.9759 4.5347 19.465C7.02376 19.2306 7.9097 17.9003 8.18251 17.2975C8.22339 17.2079 8.28152 17.1272 8.35358 17.06C8.42564 16.9928 8.51022 16.9405 8.6025 16.9061C8.69478 16.8716 8.79294 16.8556 8.89139 16.8591C8.98984 16.8626 9.08664 16.8854 9.17626 16.9262C9.26589 16.9671 9.34659 17.0252 9.41375 17.0973C9.48092 17.1694 9.53323 17.254 9.5677 17.3462C9.60217 17.4385 9.61814 17.5367 9.61467 17.6351C9.61121 17.7336 9.58839 17.8304 9.54751 17.92H9.54658Z" fill="#259AD0"/>
      </svg>
    ),
  },
  {
    id: 3,
    value: '9',
    title: 'First to File',
    tag: 'First-to-file achievements',
    color: '#F8931D',
    iconBg: '#FFF7ED',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="19" viewBox="0 0 15 19" fill="none">
        <rect x="0.832031" y="0.833984" width="13.3341" height="16.6667" stroke="#F8931D" strokeWidth="1.66667" strokeLinejoin="round" />
        <path d="M4.41797 11.25H10.5817" stroke="#F8931D" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5.55469 2.22266H9.4438" stroke="#F8931D" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const cdmoPoints = [
  'Fully backward-integrated API to finished dose platform',
  'Dedicated CDMO teams with 200+ R&D scientists including 20+ PhDs',
  'Track record with regulated markets: US, EU, Japan, Korea, Brazil',
  'Multi-site redundancy with 10 USFDA-approved manufacturing units',
  'In-house regulatory filing capability across all major markets',
  'Flexible capacity: 1 kg lab scale to 1,000 kg commercial batches',
];

const Services = () => {
  return (
    <section className="services-section">
      {/* Top Gray Background Area */}
      <div className="services-top-area">
        <div className="services-top-container">
          {/* Section Heading */}
          <SecHeading
            title="CDMO Services"
            align="center"
            descAlign="center"
            maxWidth={820}
            descClassName="cdmo-services-desc"
          >
            <span className="cdmo-services-desc-lead">
              Viyash also provides end-to-end development and manufacturing services - from early-stage molecule to commercial scale, with backward integration facilities to leading global customers.
            </span>
            <span className="cdmo-services-desc-sub">
              We work with innovators, generics companies and virtual pharma teams across API development for both human and animal health.
            </span>
          </SecHeading>



          {/* 3 Stat Cards Row */}
          <div className="cdmo-stat-cards-grid">
            {statCardsData.map((card) => (
              <div key={card.id} className="cdmo-stat-card">
                <div className="cdmo-stat-icon-box" style={{ background: card.iconBg }}>
                  {card.icon}
                </div>
                <div className="cdmo-stat-content">
                  <div className="cdmo-stat-value" style={{ color: card.color }}>
                    {card.value}
                  </div>
                  <div className="cdmo-stat-title">{card.title}</div>
                  <div className="cdmo-stat-tag">{card.tag}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom White Background Area */}
      <div className="services-bottom-area">
        <div className="services-bottom-container">
          {/* Left Column: Image Card */}
          <div className="cdmo-image-card">
            <img
              src={cdmoScientistsImg}
              alt="Science-Driven Development - Molecular research and lab equipment"
              className="cdmo-image-card-img"
            />
            <div className="cdmo-image-card-overlay">
              <h3 className="cdmo-image-card-title">Science-Driven Development</h3>
              <p className="cdmo-image-card-tag">
                First-shot OK chemistry powered by 180+ scientists and 13 dedicated research labs
              </p>
            </div>
          </div>

          {/* Right Column: Why Viyash Card */}
          <div className="cdmo-why-card">
            <h3 className="cdmo-why-title">Why Viyash as Your CDMO?</h3>
            <p className="cdmo-why-tag">
              With a deeply integrated development-to-commercial platform, Viyash eliminates the hand-off risk inherent to fragmented CDMO partnerships. One partner - from IND-enabling to commercial supply.
            </p>

            <ul className="cdmo-points-list">
              {cdmoPoints.map((point, index) => (
                <li key={index} className="cdmo-point-item">
                  <span className="cdmo-point-icon-box">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <g clipPath="url(#clip0_1556_8187_point)">
                        <path
                          d="M12.7172 5.83272C12.9836 7.14014 12.7937 8.49938 12.1793 9.68376C11.5648 10.8681 10.5629 11.8061 9.34057 12.3412C8.11826 12.8762 6.74947 12.9761 5.46244 12.6241C4.17542 12.2721 3.04796 11.4895 2.2681 10.4069C1.48823 9.32423 1.10309 8.00694 1.17691 6.67469C1.25072 5.34245 1.77903 4.07577 2.67373 3.0859C3.56843 2.09603 4.77544 1.4428 6.09347 1.23515C7.41151 1.02749 8.76089 1.27797 9.9166 1.9448"
                          stroke="white"
                          strokeWidth="1.16667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M5.25 6.41732L7 8.16732L12.8333 2.33398"
                          stroke="white"
                          strokeWidth="1.16667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_1556_8187_point">
                          <rect width="14" height="14" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                  </span>
                  <span className="cdmo-point-text">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
