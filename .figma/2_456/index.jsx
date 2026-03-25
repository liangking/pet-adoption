import React, { useEffect, useRef, useState } from 'react';

import styles from './index.module.scss';

const Component = () => {
  const heroRef = useRef(null);
  const storyRef = useRef(null);
  const medicalRef = useRef(null);
  const relatedRef = useRef(null);
  
  const [heroVisible, setHeroVisible] = useState(false);
  const [storyVisible, setStoryVisible] = useState(false);
  const [medicalVisible, setMedicalVisible] = useState(false);
  const [relatedVisible, setRelatedVisible] = useState(false);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === heroRef.current) setHeroVisible(true);
          if (entry.target === storyRef.current) setStoryVisible(true);
          if (entry.target === medicalRef.current) setMedicalVisible(true);
          if (entry.target === relatedRef.current) setRelatedVisible(true);
        }
      });
    }, observerOptions);

    if (heroRef.current) observer.observe(heroRef.current);
    if (storyRef.current) observer.observe(storyRef.current);
    if (medicalRef.current) observer.observe(medicalRef.current);
    if (relatedRef.current) observer.observe(relatedRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.frame}>
      <div className={styles.main}>
        <div 
          ref={heroRef}
          className={`${styles.heroSectionEditorial} ${heroVisible ? styles.animateIn : ''}`}
        >
          <div className={`${styles.asymmetricPhotoGalle} ${styles.animateSlideInLeft}`}>
            <div className={styles.container2}>
              <div className={styles.container}>
                <div className={styles.overlay}>
                  <p className={styles.text}>新到成员</p>
                </div>
              </div>
            </div>
            <div className={styles.autoWrapper}>
              <div className={styles.container3}>
                <img
                  src="/image/mn4d0yk0-raszlm3.png"
                  className={styles.aB6AXuBxmEwx59V4VQu8}
                />
              </div>
              <div className={styles.container5}>
                <div className={styles.container4}>
                  <p className={styles.text2}>+12</p>
                </div>
              </div>
            </div>
          </div>
          <div className={`${styles.background7} ${styles.animateSlideInRight}`}>
            <div className={styles.overlayShadow}>
              <p className={styles.milo}>Milo</p>
              <div className={styles.container7}>
                <img
                  src="/image/mn4d0yjw-jdrcdad.svg"
                  className={styles.container6}
                />
                <p className={styles.text3}>华盛顿州，西雅图</p>
              </div>
              <div className={styles.container9}>
                <div className={styles.autoWrapper2}>
                  <div className={`${styles.background} ${styles.animateScaleIn}`}>
                    <div className={styles.container8}>
                      <p className={styles.text4}>品种</p>
                    </div>
                    <p className={styles.text5}>黄金猎犬</p>
                  </div>
                  <div className={`${styles.background2} ${styles.animateScaleInDelay}`}>
                    <div className={styles.container8}>
                      <p className={styles.text4}>体重</p>
                    </div>
                    <p className={styles.text6}>65 磅</p>
                  </div>
                </div>
                <div className={styles.autoWrapper3}>
                  <div className={`${styles.background3} ${styles.animateScaleInDelay2}`}>
                    <div className={styles.container8}>
                      <p className={styles.text4}>年龄</p>
                    </div>
                    <p className={styles.text7}>2 岁</p>
                  </div>
                  <div className={`${styles.background4} ${styles.animateScaleInDelay3}`}>
                    <div className={styles.container8}>
                      <p className={styles.text4}>性别</p>
                    </div>
                    <p className={styles.text8}>公犬</p>
                  </div>
                </div>
              </div>
              <div className={styles.container11}>
                <div className={`${styles.button} ${styles.hoverGlow}`}>
                  <div className={styles.buttonShadow}>
                    <p className={styles.text9}>领养 Milo</p>
                  </div>
                </div>
                <div className={`${styles.button2} ${styles.hoverLift}`}>
                  <img
                    src="/image/mn4d0yjw-35o4lpz.svg"
                    className={styles.container10}
                  />
                  <p className={styles.text10}>联系救助站</p>
                </div>
              </div>
              <div className={styles.container14}>
                <div className={`${styles.button3} ${styles.hoverScale}`}>
                  <div className={styles.background5}>
                    <img
                      src="/image/mn4d0yjw-cm3oik7.svg"
                      className={styles.container12}
                    />
                  </div>
                  <p className={styles.text11}>分享</p>
                </div>
                <div className={`${styles.button4} ${styles.hoverScale}`}>
                  <div className={styles.background6}>
                    <img
                      src="/image/mn4d0yjw-qu62lel.svg"
                      className={styles.container13}
                    />
                  </div>
                  <p className={styles.text11}>收藏</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div 
          ref={storyRef}
          className={`${styles.sectionMainNarrative} ${storyVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.container22}>
            <div className={styles.aboutMilo}>
              <p className={styles.text12}>Milo 的故事</p>
              <div className={styles.container15}>
                <p className={styles.text13}>
                  Milo
                  就像是狗狗世界里的小太阳。他最初在一家乡村救助站被发现，在那里他温柔的性
                  <br />
                  格深得工作人员的喜爱，现在他正在寻找一个属于自己的"永恒草坪"。他非常感性，总
                  <br />
                  能敏锐地察觉到主人的心情，在你需要安慰时送上温暖的爪爪，或是在你想偷懒时调皮
                  <br />
                  地拱拱你，带你出去散心。
                </p>
                <p className={styles.text13}>
                  无论是黎明时分的追逐网球，还是蜷缩在沙发上陪你刷剧，Milo
                  都能完美适应。他很有
                  <br />
                  耐心，感情深厚。每当见到心爱的人时，他还会露出独特的"笑脸"，那是他最兴奋的时
                  <br />
                  刻。
                </p>
              </div>
            </div>
            <div className={styles.personalityChips}>
              <p className={styles.text14}>Milo 的性格特征</p>
              <div className={styles.container21}>
                <div className={styles.autoWrapper4}>
                  <div className={`${styles.background8} ${styles.animateChip}`}>
                    <img
                      src="/image/mn4d0yjw-ivakr0c.svg"
                      className={styles.container16}
                    />
                    <p className={styles.text15}>活泼爱玩</p>
                  </div>
                  <div className={`${styles.background9} ${styles.animateChipDelay}`}>
                    <img
                      src="/image/mn4d0yjw-8cs2td2.svg"
                      className={styles.container17}
                    />
                    <p className={styles.text15}>社交达人</p>
                  </div>
                </div>
                <div className={`${styles.background10} ${styles.animateChipDelay2}`}>
                  <img
                    src="/image/mn4d0yjw-n4xa05o.svg"
                    className={styles.container18}
                  />
                  <p className={styles.text16}>对儿童友善</p>
                </div>
                <div className={`${styles.background11} ${styles.animateChipDelay3}`}>
                  <img
                    src="/image/mn4d0yjw-yilhv9r.svg"
                    className={styles.container19}
                  />
                  <p className={styles.text16}>学习能力强</p>
                </div>
                <div className={`${styles.background12} ${styles.animateChipDelay4}`}>
                  <img
                    src="/image/mn4d0yjw-exaaxyw.svg"
                    className={styles.container20}
                  />
                  <p className={styles.text15}>安静陪伴</p>
                </div>
              </div>
            </div>
          </div>
          <div 
            ref={medicalRef}
            className={`${styles.container34} ${medicalVisible ? styles.animateSlideInRight : ''}`}
          >
            <div className={`${styles.medicalHistoryCard} ${styles.hoverLift}`}>
              <div className={styles.heading3}>
                <img
                  src="/image/mn4d0yjw-vevxihw.svg"
                  className={styles.container10}
                />
                <p className={styles.text17}>健康状况</p>
              </div>
              <div className={styles.list}>
                <div className={`${styles.item} ${styles.animateListItem}`}>
                  <img
                    src="/image/mn4d0yjw-41bzxr0.svg"
                    className={styles.margin}
                  />
                  <div className={styles.container24}>
                    <div className={styles.container23}>
                      <p className={styles.text18}>疫苗接种</p>
                    </div>
                    <p className={styles.text19}>核心疫苗均已接种完毕</p>
                  </div>
                </div>
                <div className={`${styles.item2} ${styles.animateListItemDelay}`}>
                  <img
                    src="/image/mn4d0yjw-41bzxr0.svg"
                    className={styles.margin}
                  />
                  <div className={styles.container25}>
                    <div className={styles.container23}>
                      <p className={styles.text18}>绝育状态</p>
                    </div>
                    <p className={styles.text20}>已于 2024年1月 完成</p>
                  </div>
                </div>
                <div className={`${styles.item3} ${styles.animateListItemDelay2}`}>
                  <img
                    src="/image/mn4d0yjw-41bzxr0.svg"
                    className={styles.margin}
                  />
                  <div className={styles.container26}>
                    <div className={styles.container23}>
                      <p className={styles.text18}>芯片植入</p>
                    </div>
                    <p className={styles.text21}>识别编号 #9851123409</p>
                  </div>
                </div>
                <div className={`${styles.item4} ${styles.animateListItemDelay3}`}>
                  <img
                    src="/image/mn4d0yjw-16a3ken.svg"
                    className={styles.margin}
                  />
                  <div className={styles.container28}>
                    <div className={styles.container27}>
                      <p className={styles.text22}>过敏原</p>
                    </div>
                    <p className={styles.text23}>对谷物类零食敏感</p>
                  </div>
                </div>
              </div>
            </div>
            <div className={`${styles.shelterInfoMap} ${styles.hoverLift}`}>
              <div className={styles.container32}>
                <div className={styles.background13}>
                  <img
                    src="/image/mn4d0yjw-2dh6fv8.svg"
                    className={styles.container29}
                  />
                </div>
                <div className={styles.container31}>
                  <div className={styles.container30}>
                    <p className={styles.text24}>合作救助机构</p>
                  </div>
                  <p className={styles.text25}>Rainy Day Rescues</p>
                </div>
              </div>
              <div className={styles.background14}>
                <img
                  src="/image/mn4d0yk0-5bv3zs4.png"
                  className={styles.aB6AXuBbft4Kf63CgYwo}
                />
              </div>
              <div className={styles.container33}>
                <p className={styles.text26}>位于北西雅图。仅限预约见面。</p>
              </div>
            </div>
          </div>
        </div>
        <div 
          ref={relatedRef}
          className={`${styles.sectionRelatedPetsCa} ${relatedVisible ? styles.animateIn : ''}`}
        >
          <div className={styles.container37}>
            <div className={styles.paragraph}>
              <p className={styles.text27}>探索更多</p>
              <p className={styles.text28}>像 Milo 一样的伙伴</p>
            </div>
            <div className={styles.container36}>
              <div className={`${styles.button5} ${styles.hoverScale}`}>
                <img
                  src="/image/mn4d0yjw-ja6cvyv.svg"
                  className={styles.container35}
                />
              </div>
              <div className={`${styles.button5} ${styles.hoverScale}`}>
                <img
                  src="/image/mn4d0yjw-s22r0es.svg"
                  className={styles.container35}
                />
              </div>
            </div>
          </div>
          <div className={styles.container45}>
            <div className={`${styles.petCard1} ${styles.hoverLift} ${styles.animateCard}`}>
              <div className={styles.aB6AXuDJaPhVToUIsald}>
                <div className={styles.overlay2}>
                  <p className={styles.text29}>3 个月大</p>
                </div>
              </div>
              <div className={styles.container40}>
                <p className={styles.cooper}>Cooper</p>
                <p className={styles.text30}>拉布拉多猎犬混种</p>
                <div className={styles.container39}>
                  <p className={styles.text31}>加州，旧金山</p>
                  <img
                    src="/image/mn4d0yjw-ziko1d6.svg"
                    className={styles.container38}
                  />
                </div>
              </div>
            </div>
            <div className={`${styles.petCard2} ${styles.hoverLift} ${styles.animateCardDelay}`}>
              <div className={styles.aB6AXuCphvfhOLwmGDft}>
                <div className={styles.overlay3}>
                  <p className={styles.text32}>4 岁</p>
                </div>
              </div>
              <div className={styles.container42}>
                <p className={styles.cooper}>Luna</p>
                <p className={styles.text30}>萨摩耶</p>
                <div className={styles.container41}>
                  <p className={styles.text33}>卑诗省，温哥华</p>
                  <img
                    src="/image/mn4d0yjw-ziko1d6.svg"
                    className={styles.container38}
                  />
                </div>
              </div>
            </div>
            <div className={`${styles.petCard3} ${styles.hoverLift} ${styles.animateCardDelay2}`}>
              <div className={styles.aB6AXuCAyk0AdHo9WTPr}>
                <div className={styles.overlay4}>
                  <p className={styles.text34}>1 岁</p>
                </div>
              </div>
              <div className={styles.container44}>
                <p className={styles.cooper}>Rex</p>
                <p className={styles.text30}>杜宾犬</p>
                <div className={styles.container43}>
                  <p className={styles.text35}>俄勒冈州，波特兰</p>
                  <img
                    src="/image/mn4d0yjw-ziko1d6.svg"
                    className={styles.container38}
                  />
                </div>
              </div>
            </div>
            <div className={`${styles.petCard4} ${styles.hoverLift} ${styles.animateCardDelay3}`}>
              <div className={styles.aB6AXuAMsVXxTMyLlQx2}>
                <div className={styles.overlay5}>
                  <p className={styles.text36}>2 岁</p>
                </div>
              </div>
              <div className={styles.container44}>
                <p className={styles.cooper}>Boba</p>
                <p className={styles.text30}>潘布鲁克威尔斯柯基犬</p>
                <div className={styles.container43}>
                  <p className={styles.text35}>华盛顿州，西雅图</p>
                  <img
                    src="/image/mn4d0yjw-ziko1d6.svg"
                    className={styles.container38}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.container50}>
          <div className={styles.container47}>
            <p className={styles.text37}>育爱连接</p>
            <div className={styles.container46}>
              <div className={styles.link}>
                <p className={styles.text38}>寻找宠物</p>
              </div>
              <div className={styles.link2}>
                <p className={styles.text39}>成功案例</p>
              </div>
              <div className={styles.link2}>
                <p className={styles.text39}>关于我们</p>
              </div>
              <div className={styles.link2}>
                <p className={styles.text39}>资源指南</p>
              </div>
            </div>
          </div>
          <div className={styles.container49}>
            <div className={`${styles.button6} ${styles.hoverScale}`}>
              <img
                src="/image/mn4d0yjw-rq8w6mu.svg"
                className={styles.container38}
              />
            </div>
            <div className={`${styles.button7} ${styles.hoverScale}`}>
              <img
                src="/image/mn4d0yjw-5vsjsyf.svg"
                className={styles.container48}
              />
            </div>
            <div className={`${styles.backgroundBorder} ${styles.hoverScale}`}>
              <img
                src="/image/mn4d0yk0-lhwcvyn.png"
                className={styles.userProfileAvatar}
              />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.container57}>
        <div className={styles.container53}>
          <div className={styles.container51}>
            <p className={styles.text40}>育爱连接</p>
          </div>
          <div className={styles.container52}>
            <p className={styles.text41}>
              搭建爱心家庭与待领养宠物之间的桥梁。每一次领养都是一次
              <br />
              重获新生的动人故事。
            </p>
          </div>
        </div>
        <div className={styles.container54}>
          <div className={styles.link3}>
            <p className={styles.text42}>隐私政策</p>
          </div>
          <div className={styles.link3}>
            <p className={styles.text42}>服务条款</p>
          </div>
          <div className={styles.link3}>
            <p className={styles.text42}>联系支持</p>
          </div>
          <div className={styles.link3}>
            <p className={styles.text42}>志愿服务</p>
          </div>
          <div className={styles.link3}>
            <p className={styles.text42}>捐赠支持</p>
          </div>
        </div>
        <div className={styles.container56}>
          <div className={styles.container55}>
            <p className={styles.text43}>
              © 2024 育爱连接宠物领养中心。保留所有权利。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component;
