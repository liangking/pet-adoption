import React, { useEffect, useRef, useState } from 'react';
import styles from './index.module.scss';

const Component = () => {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const ctaRef = useRef(null);
  const [heroVisible, setHeroVisible] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [activeButton, setActiveButton] = useState('browse');

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.pageYOffset);
    };

    window.addEventListener('scroll', handleScroll);
    
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === heroRef.current) setHeroVisible(true);
          if (entry.target === cardRef.current) setCardVisible(true);
          if (entry.target === ctaRef.current) setCtaVisible(true);
        }
      });
    }, observerOptions);

    if (heroRef.current) observer.observe(heroRef.current);
    if (cardRef.current) observer.observe(cardRef.current);
    if (ctaRef.current) observer.observe(ctaRef.current);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={styles.frame7}>
      <div className={styles.main}>
        <div 
          ref={heroRef}
          className={`${styles.heroSection} ${heroVisible ? styles.animateIn : ''}`}
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
          <div className={styles.container7}>
            <p className={`${styles.text3} ${styles.animateText}`}>
              <span className={styles.text}>每一个生命都值得</span>
              <br />
              <span className={styles.text}>一个</span>
              <span className={styles.text2}>温暖</span>
              <span className={styles.text}>的家。</span>
            </p>
            <p className={`${styles.text4} ${styles.animateTextDelay}`}>
              不只是数据匹配，更是心灵的契合。通过直观的生活方式评估，
              <br />
              为您连接最理想的毛茸伴侣。
            </p>
            <div className={`${styles.searchBarIntegrated} ${styles.animateScaleIn}`}>
              <div className={styles.container3}>
                <img
                  src="/image/mn4d0ykb-bpb9luk.svg"
                  className={styles.container}
                />
                <div className={styles.container2}>
                  <p className={styles.text5}>狗狗、猫咪、小兔子...</p>
                </div>
              </div>
              <div className={styles.verticalDivider} />
              <div className={styles.container5}>
                <img
                  src="/image/mn4d0ykb-pdlyzgb.svg"
                  className={styles.container4}
                />
                <div className={styles.container2}>
                  <p className={styles.text5}>所在地</p>
                </div>
              </div>
              <div className={`${styles.button} ${styles.hoverLift}`}>
                <p className={styles.text6}>搜索</p>
                <img
                  src="/image/mn4d0ykb-2jpzcbo.svg"
                  className={styles.container6}
                />
              </div>
            </div>
          </div>
          <div className={`${styles.container9} ${styles.animateFloat}`}>
            <div className={styles.autoWrapper}>
              <div className={styles.overlayShadow}>
                <img src="/image/mn4d0ykk-if00t1v.png" className={styles.frame} />
              </div>
            </div>
            <div className={`${styles.backgroundShadow} ${styles.animatePulse}`}>
              <div className={styles.container8}>
                <p className={styles.text7}>98% 匹配度</p>
              </div>
              <div className={styles.paragraph}>
                <p className={styles.text8}>适合热爱户外运动和大</p>
                <p className={styles.text9}>家庭。</p>
              </div>
            </div>
          </div>
        </div>

        <div 
          ref={cardRef}
          className={`${styles.container25} ${cardVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.container11}>
            <div className={styles.paragraph2}>
              <p className={`${styles.text10} ${styles.animateText}`}>遇见你的新伙伴</p>
              <p className={`${styles.text11} ${styles.animateTextDelay}`}>正在寻找家的毛孩子</p>
            </div>
            <div className={`${styles.button2} ${styles.hoverLift}`}>
              <p className={styles.text12}>浏览全部宠物</p>
              <img
                src="/image/mn4d0ykb-37zwp1a.svg"
                className={styles.container10}
              />
            </div>
          </div>
          <div className={styles.container24}>
            <div className={`${styles.petCard1Large} ${styles.hoverLift} ${styles.animateSlideInLeft}`}>
              <img src="/image/mn4d0ykk-s6l8wq2.png" className={styles.frame2} />
              <div className={styles.container18}>
                <div className={styles.container17}>
                  <div className={styles.container12}>
                    <p className={styles.heading3Cello}>Cello</p>
                    <div className={styles.background}>
                      <p className={styles.text13}>与儿童相处友好</p>
                    </div>
                  </div>
                  <p className={styles.text14}>
                    一个温柔的小灵魂，喜欢古典音乐和午后的窗
                    <br />
                    台。Cello一直在等待一个能让他成为关注焦点
                    <br />
                    的宁静港湾。
                  </p>
                  <div className={styles.container16}>
                    <div className={styles.container14}>
                      <div className={styles.container13}>
                        <p className={styles.text15}>年龄</p>
                      </div>
                      <p className={styles.text16}>2 岁</p>
                    </div>
                    <div className={styles.verticalDivider} />
                    <div className={styles.container15}>
                      <div className={styles.container13}>
                        <p className={styles.text15}>品种</p>
                      </div>
                      <p className={styles.text17}>燕尾服猫</p>
                    </div>
                  </div>
                </div>
                <div className={styles.buttonMargin}>
                  <div className={`${styles.button3} ${styles.hoverGlow}`}>
                    <p className={styles.text18}>约见 Cello</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={`${styles.petCard2Small} ${styles.hoverLift} ${styles.animateSlideInRight}`}>
              <div className={styles.frame3}>
                <div className={styles.button4}>
                  <img
                    src="/image/mn4d0ykb-ffoo8wn.svg"
                    className={styles.container19}
                  />
                </div>
              </div>
              <div className={styles.container23}>
                <div className={styles.container20}>
                  <p className={styles.text19}>Rusty</p>
                  <p className={styles.text20}>梗类混血</p>
                </div>
                <p className={styles.text21}>
                  活力十足，最爱接球游戏。是晨跑爱好者的绝佳搭档。
                </p>
                <div className={styles.horizontalBorder}>
                  <div className={styles.container21}>
                    <p className={styles.text22}>英国 伦敦</p>
                  </div>
                  <img
                    src="/image/mn4d0ykb-vbor2pf.svg"
                    className={styles.container22}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.container33}>
          <div className={styles.container29}>
            <p className={`${styles.text25} ${styles.animateText}`}>
              <span className={styles.text23}>那些</span>
              <span className={styles.text24}>温暖</span>
              <span className={styles.text23}>心灵的瞬间。</span>
            </p>
            <div className={styles.container28}>
              <div className={styles.blockquote}>
                <p className={styles.text26}>"</p>
                <p className={styles.text27}>
                  领养 Luna 是我们做过最棒的决定。Nurtured 团队非
                  <br />
                  常了解我们的家庭状态，并帮我们匹配了一个完美契
                  <br />
                  合我们生活方式的小伙伴。
                </p>
                <div className={styles.cite}>
                  <p className={styles.text28}>Henderson 一家</p>
                  <p className={styles.text29}>于 2023 年领养 Luna</p>
                </div>
              </div>
              <div className={styles.container27}>
                <div className={`${styles.button5} ${styles.hoverScale}`}>
                  <img
                    src="/image/mn4d0ykb-qa8tf6g.svg"
                    className={styles.container26}
                  />
                </div>
                <div className={`${styles.button5} ${styles.hoverScale}`}>
                  <img
                    src="/image/mn4d0ykb-4b2hqjo.svg"
                    className={styles.container26}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.container32}>
            <div className={styles.container30}>
              <div className={`${styles.frame4} ${styles.animateFloat}`} />
            </div>
            <div className={styles.margin}>
              <div className={styles.container31}>
                <div className={`${styles.frame5} ${styles.animateFloat}`} />
              </div>
            </div>
          </div>
        </div>

        <div 
          ref={ctaRef}
          className={`${styles.cTaSection} ${ctaVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.autoWrapper3}>
            <div className={styles.overlayBlur} />
            <div className={styles.autoWrapper2}>
              <div className={`${styles.floatingDecor} ${styles.animatePulse}`} />
              <div className={styles.heading2}>
                <p className={styles.text30}>准备好改变一个生命了吗？</p>
              </div>
            </div>
          </div>
          <div className={styles.margin2}>
            <div className={styles.container34}>
              <p className={styles.text31}>
                加入由 50,000 多名宠物爱好者组成的社区，今天就开始一段跨越一生的友
                <br />
                谊之旅。
              </p>
            </div>
          </div>
          <div className={styles.container35}>
            <div 
              className={`${styles.button6} ${activeButton === 'browse' ? styles.active : ''} ${styles.hoverLift}`}
              onClick={() => setActiveButton('browse')}
            >
              <div className={styles.buttonShadow}>
                <p className={styles.text32}>浏览所有宠物</p>
              </div>
            </div>
            <div 
              className={`${styles.button7} ${activeButton === 'volunteer' ? styles.activeOutline : ''} ${styles.hoverGlow}`}
              onClick={() => setActiveButton('volunteer')}
            >
              <p className={styles.text33}>成为志愿者</p>
            </div>
          </div>
        </div>

        <div className={styles.container38}>
          <p className={styles.text34}>Nurtured Connection</p>
          <div className={styles.container36}>
            <div className={styles.link}>
              <p className={styles.text35}>寻找宠物</p>
            </div>
            <div className={styles.link2}>
              <p className={styles.text36}>领养故事</p>
            </div>
            <div className={styles.link2}>
              <p className={styles.text36}>关于我们</p>
            </div>
            <div className={styles.link2}>
              <p className={styles.text36}>领养指南</p>
            </div>
          </div>
          <div className={styles.container37}>
            <div className={styles.button8}>
              <img
                src="/image/mn4d0ykb-n8ntkyk.svg"
                className={styles.container4}
              />
            </div>
            <div className={styles.button9}>
              <img
                src="/image/mn4d0ykb-srsp9ic.svg"
                className={styles.container19}
              />
            </div>
            <div className={styles.backgroundBorder}>
              <img src="/image/mn4d0ykk-1mczbfe.png" className={styles.frame6} />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.footer}>
        <div className={styles.container45}>
          <div className={styles.container40}>
            <div className={styles.heading22}>
              <p className={styles.text37}>Nurtured Connection</p>
            </div>
            <div className={styles.container39}>
              <p className={styles.text38}>
                我们致力于通过深思熟虑的匹配机制和完善的社区支持，革新
                <br />
                宠物寻找终身归宿的方式。
              </p>
            </div>
          </div>
          <div className={styles.container44}>
            <div className={styles.container42}>
              <div className={styles.container41}>
                <p className={styles.text39}>平台</p>
              </div>
              <div className={styles.link3}>
                <p className={styles.text40}>寻找宠物</p>
              </div>
              <div className={styles.link3}>
                <p className={styles.text40}>运作方式</p>
              </div>
              <div className={styles.link3}>
                <p className={styles.text40}>领养故事</p>
              </div>
            </div>
            <div className={styles.container42}>
              <div className={styles.container41}>
                <p className={styles.text39}>支持</p>
              </div>
              <div className={styles.link3}>
                <p className={styles.text40}>联系客服</p>
              </div>
              <div className={styles.link3}>
                <p className={styles.text40}>参与志愿</p>
              </div>
              <div className={styles.link3}>
                <p className={styles.text40}>捐赠捐款</p>
              </div>
            </div>
            <div className={styles.container43}>
              <div className={styles.container41}>
                <p className={styles.text39}>法律</p>
              </div>
              <div className={styles.link3}>
                <p className={styles.text40}>隐私政策</p>
              </div>
              <div className={styles.link3}>
                <p className={styles.text40}>服务条款</p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.horizontalBorder2}>
          <div className={styles.container46}>
            <p className={styles.text41}>
              © 2024 Nurtured Connection 宠物领养平台。保留所有权利。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component;
