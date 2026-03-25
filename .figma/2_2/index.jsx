import React, { useEffect, useRef, useState } from 'react';

import styles from './index.module.scss';

const Component = () => {
  const sidebarRef = useRef(null);
  const appsRef = useRef(null);
  const favoritesRef = useRef(null);
  const savedRef = useRef(null);
  
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [appsVisible, setAppsVisible] = useState(false);
  const [favoritesVisible, setFavoritesVisible] = useState(false);
  const [savedVisible, setSavedVisible] = useState(false);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === sidebarRef.current) setSidebarVisible(true);
          if (entry.target === appsRef.current) setAppsVisible(true);
          if (entry.target === favoritesRef.current) setFavoritesVisible(true);
          if (entry.target === savedRef.current) setSavedVisible(true);
        }
      });
    }, observerOptions);

    if (sidebarRef.current) observer.observe(sidebarRef.current);
    if (appsRef.current) observer.observe(appsRef.current);
    if (favoritesRef.current) observer.observe(favoritesRef.current);
    if (savedRef.current) observer.observe(savedRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.frame6}>
      <div className={styles.main}>
        <div 
          ref={sidebarRef}
          className={`${styles.asideSidebarNavigati} ${sidebarVisible ? styles.animateSlideInLeft : ''}`}
        >
          <div className={styles.container}>
            <p className={styles.text}>你好，莎拉</p>
            <p className={styles.text2}>管理您寻找伴侣宠物的旅程。</p>
          </div>
          <div className={styles.nav}>
            <div className={`${styles.link} ${styles.activeLink}`}>
              <img
                src="/image/mn4d0yiq-jzbtsvi.svg"
                className={styles.container2}
              />
              <p className={styles.text3}>仪表盘</p>
            </div>
            <div className={`${styles.link2} ${styles.hoverLink}`}>
              <img
                src="/image/mn4d0yiq-3zgai5o.svg"
                className={styles.container3}
              />
              <p className={styles.text4}>我的申请</p>
            </div>
            <div className={`${styles.link3} ${styles.hoverLink}`}>
              <img
                src="/image/mn4d0yiq-da3ctlw.svg"
                className={styles.container4}
              />
              <p className={styles.text4}>我的收藏</p>
            </div>
            <div className={`${styles.link4} ${styles.hoverLink}`}>
              <img
                src="/image/mn4d0yiq-d3xgbd8.svg"
                className={styles.container2}
              />
              <p className={styles.text5}>保存的搜索</p>
            </div>
            <div className={styles.margin}>
              <div className={styles.horizontalDivider} />
            </div>
            <div className={`${styles.link5} ${styles.hoverLink}`}>
              <img
                src="/image/mn4d0yiq-9k00g3q.svg"
                className={styles.container5}
              />
              <p className={styles.text4}>账户设置</p>
            </div>
          </div>
          <div className={styles.supportCardMargin}>
            <div className={`${styles.supportCard} ${styles.hoverLift}`}>
              <p className={styles.text6}>申请过程中需要帮助吗？</p>
              <div className={`${styles.button} ${styles.hoverGlow}`}>
                <p className={styles.text7}>联系专家</p>
              </div>
              <img
                src="/image/mn4d0yiq-csa4gj4.svg"
                className={styles.container6}
              />
            </div>
          </div>
        </div>
        <div className={styles.sectionMainContentAr}>
          <div 
            ref={appsRef}
            className={`${styles.activeApplicationsHo} ${appsVisible ? styles.animateIn : ''}`}
          >
            <div className={styles.container7}>
              <p className={styles.text8}>进行中的申请</p>
              <p className={styles.text9}>查看全部 (3)</p>
            </div>
            <div className={styles.container15}>
              <div className={`${styles.appCard1} ${styles.hoverLift} ${styles.animateCard}`}>
                <div className={styles.appCard1Shadow}>
                  <div className={styles.container8}>
                    <img
                      src="/image/mn4d0yiv-5b31xpy.png"
                      className={styles.frame}
                    />
                  </div>
                  <div className={styles.container11}>
                    <div className={styles.container9}>
                      <p className={styles.heading3Cooper}>Cooper</p>
                      <div className={styles.background}>
                        <p className={styles.text10}>审核中</p>
                      </div>
                    </div>
                    <p className={styles.text11}>比格犬 • 老年 • 8岁</p>
                    <div className={styles.container10}>
                      <div className={styles.background3}>
                        <div className={styles.background2} />
                      </div>
                      <p className={styles.text12}>第 3 步 (共 4 步)</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className={`${styles.appCard2} ${styles.hoverLift} ${styles.animateCardDelay}`}>
                <div className={styles.appCard2Shadow}>
                  <div className={styles.container8}>
                    <img
                      src="/image/mn4d0yiv-bt7nubh.png"
                      className={styles.frame}
                    />
                  </div>
                  <div className={styles.container14}>
                    <div className={styles.container12}>
                      <p className={styles.heading3Mochi}>Mochi</p>
                      <div className={styles.background4}>
                        <p className={styles.text13}>已面试</p>
                      </div>
                    </div>
                    <p className={styles.text14}>中华田园猫(短毛) • 成年 • 3岁</p>
                    <div className={styles.container13}>
                      <div className={styles.background6}>
                        <div className={styles.background5} />
                      </div>
                      <p className={styles.text15}>最后一步</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div 
            ref={favoritesRef}
            className={`${styles.favoritedPetsAsymmet} ${favoritesVisible ? styles.animateIn : ''}`}
          >
            <div className={styles.container16}>
              <p className={styles.text16}>心仪的伙伴</p>
              <p className={styles.text17}>探索更多</p>
            </div>
            <div className={styles.container20}>
              <div className={`${styles.petCard1} ${styles.hoverLift} ${styles.animateCard}`}>
                <div className={styles.overlayShadow}>
                  <div className={styles.frame2}>
                    <div className={`${styles.button2} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yiq-lwz43an.svg"
                        className={styles.container4}
                      />
                    </div>
                  </div>
                </div>
                <div className={styles.heading4}>
                  <p className={styles.text18}>Luna</p>
                </div>
                <div className={styles.container17}>
                  <p className={styles.text19}>金毛寻回犬</p>
                  <p className={styles.text20}>•</p>
                  <p className={styles.text21}>4个月大</p>
                </div>
              </div>
              <div className={`${styles.petCard2LargeVertica} ${styles.hoverLift} ${styles.animateCardDelay}`}>
                <div className={styles.overlayShadow2}>
                  <div className={styles.frame3}>
                    <div className={`${styles.button2} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yiq-lwz43an.svg"
                        className={styles.container4}
                      />
                    </div>
                  </div>
                </div>
                <div className={styles.heading42}>
                  <p className={styles.text22}>Ghost</p>
                </div>
                <div className={styles.container18}>
                  <p className={styles.text23}>暹罗猫</p>
                  <p className={styles.text20}>•</p>
                  <p className={styles.text24}>2岁</p>
                </div>
              </div>
              <div className={`${styles.petCard3} ${styles.hoverLift} ${styles.animateCardDelay2}`}>
                <div className={styles.overlayShadow3}>
                  <div className={styles.frame4}>
                    <div className={`${styles.button2} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yiq-lwz43an.svg"
                        className={styles.container4}
                      />
                    </div>
                  </div>
                </div>
                <div className={styles.heading43}>
                  <p className={styles.text25}>Oliver</p>
                </div>
                <div className={styles.container19}>
                  <p className={styles.text23}>柯基犬</p>
                  <p className={styles.text20}>•</p>
                  <p className={styles.text26}>1岁</p>
                </div>
              </div>
            </div>
          </div>
          <div 
            ref={savedRef}
            className={`${styles.savedSearchHighlight} ${savedVisible ? styles.animateSlideInRight : ''}`}
          >
            <div className={styles.gradient}>
              <div className={styles.container22}>
                <div className={styles.background7}>
                  <p className={styles.text27}>发现新匹配</p>
                </div>
                <p className={styles.text28}>
                  您的搜索"波特兰的法国斗牛犬"有 2 位新
                  <br />
                  朋友。
                </p>
                <div className={styles.container21}>
                  <p className={styles.text29}>
                    我们为您找到了符合您特定家庭条件的新伙伴。
                  </p>
                </div>
              </div>
              <div className={`${styles.button3} ${styles.hoverGlow}`}>
                <div className={styles.buttonShadow}>
                  <p className={styles.text30}>查看匹配</p>
                  <img
                    src="/image/mn4d0yiq-sm5px70.svg"
                    className={styles.container23}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.nav2}>
          <p className={styles.text31}>Nurtured Connection</p>
          <div className={styles.container24}>
            <div className={styles.link6}>
              <p className={styles.text32}>寻找宠物</p>
            </div>
            <div className={styles.link6}>
              <p className={styles.text32}>成功案例</p>
            </div>
            <div className={styles.link6}>
              <p className={styles.text32}>关于我们</p>
            </div>
            <div className={styles.link6}>
              <p className={styles.text32}>资源中心</p>
            </div>
          </div>
          <div className={styles.container25}>
            <img
              src="/image/mn4d0yiq-pw2yf2y.svg"
              className={styles.container3}
            />
            <img
              src="/image/mn4d0yiq-da3ctlw.svg"
              className={styles.container4}
            />
            <div className={styles.overlayShadow4}>
              <img src="/image/mn4d0yiv-mt9f63s.png" className={styles.frame5} />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.container28}>
        <p className={styles.text33}>Nurtured Connection</p>
        <div className={styles.container26}>
          <div className={styles.link7}>
            <p className={styles.text34}>隐私政策</p>
          </div>
          <div className={styles.link7}>
            <p className={styles.text34}>服务条款</p>
          </div>
          <div className={styles.link7}>
            <p className={styles.text34}>联系支持</p>
          </div>
          <div className={styles.link8}>
            <p className={styles.text35}>志愿者招募</p>
          </div>
          <div className={styles.link9}>
            <p className={styles.text36}>捐赠</p>
          </div>
        </div>
        <div className={styles.container27}>
          <p className={styles.text37}>
            © 2024 Nurtured Connection 宠物领养。保留所有权利。
          </p>
        </div>
      </div>
    </div>
  );
}

export default Component;
