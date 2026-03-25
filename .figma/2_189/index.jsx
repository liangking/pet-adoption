import React, { useEffect, useRef, useState } from 'react';
import styles from './index.module.scss';

const Component = () => {
  const [visibleCards, setVisibleCards] = useState([]);
  const gridRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setVisibleCards(prev => [...prev, index]);
            }, index * 100);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('[data-animate="card"]');
    cards.forEach((card, index) => {
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.frame8}>
      <div className={styles.main}>
        <div className={`${styles.pageHeader} ${styles.animateIn}`}>
          <p className={styles.text3}>
            <span className={styles.text}>遇见你未来的&nbsp;</span>
            <span className={styles.text2}>灵魂伴侣</span>
          </p>
          <div className={styles.container}>
            <p className={styles.text4}>
              浏览我们精心筛选的等待领养的宠物。这里的每一个小生命都有独特的故事，也拥有
              <br />
              一颗充满爱的心期待与你分享。
            </p>
          </div>
        </div>
        <div className={styles.container33}>
          <div className={`${styles.asideSidebarFilters} ${styles.animateSlideInLeft}`}>
            <div className={styles.backgroundShadow}>
              <div className={styles.container2}>
                <p className={styles.text5}>筛选条件</p>
                <p className={`${styles.text6} ${styles.hoverLink}`}>清除全部</p>
              </div>
              <div className={styles.filterGroups}>
                <div className={styles.sectionSpecies}>
                  <p className={styles.text7}>物种</p>
                  <div className={styles.container3}>
                    <div className={styles.autoWrapper}>
                      <div className={`${styles.button} ${styles.activeButton}`}>
                        <p className={styles.text8}>汪星人</p>
                      </div>
                      <div className={`${styles.button2} ${styles.hoverButton}`}>
                        <p className={styles.text9}>其他</p>
                      </div>
                    </div>
                    <div className={`${styles.button3} ${styles.hoverButton}`}>
                      <p className={styles.text10}>喵星人</p>
                    </div>
                    <div className={`${styles.button4} ${styles.hoverButton}`}>
                      <p className={styles.text9}>鸟类</p>
                    </div>
                  </div>
                </div>
                <div className={styles.sectionAgeRange}>
                  <p className={styles.text7}>年龄</p>
                  <div className={styles.container5}>
                    <div className={`${styles.label} ${styles.hoverRadio}`}>
                      <div className={styles.border} />
                      <p className={styles.text11}>幼年 (0-1岁)</p>
                    </div>
                    <div className={`${styles.label2} ${styles.hoverRadio}`}>
                      <div className={styles.backgroundBorder}>
                        <img
                          src="/image/mn4d0yj8-2mneb5r.svg"
                          className={styles.container4}
                        />
                      </div>
                      <p className={styles.text11}>青年 (1-3岁)</p>
                    </div>
                    <div className={`${styles.label3} ${styles.hoverRadio}`}>
                      <div className={styles.border} />
                      <p className={styles.text12}>成年 (3-8岁)</p>
                    </div>
                    <div className={`${styles.label4} ${styles.hoverRadio}`}>
                      <div className={styles.border} />
                      <p className={styles.text13}>老年 (8岁以上)</p>
                    </div>
                  </div>
                </div>
                <div className={styles.sectionSize}>
                  <p className={styles.text7}>体型</p>
                  <div className={styles.imageFill}>
                    <img
                      src="/image/mn4d0yj8-njr44m8.svg"
                      className={styles.sVg}
                    />
                    <div className={styles.container6}>
                      <p className={styles.text14}>全部体型</p>
                    </div>
                  </div>
                </div>
                <div className={styles.sectionGender}>
                  <p className={styles.text7}>性别</p>
                  <div className={styles.container7}>
                    <img
                      src="/image/mn4d0yj8-fm681w5.svg"
                      className={`${styles.button5} ${styles.hoverScale}`}
                    />
                    <img
                      src="/image/mn4d0yj8-yz1wabv.svg"
                      className={`${styles.button5} ${styles.hoverScale}`}
                    />
                  </div>
                </div>
                <div className={styles.sectionEnergyLevel}>
                  <p className={styles.text7}>精力水平</p>
                  <div className={styles.container9}>
                    <div className={styles.input} />
                    <div className={styles.container8}>
                      <p className={styles.text15}>安静随和</p>
                      <p className={styles.text15}>活泼好动</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.mainListingArea}>
            <div className={`${styles.sortingAndMeta} ${styles.animateIn}`}>
              <p className={styles.text18}>
                <span className={styles.text16}>找到&nbsp;</span>
                <span className={styles.text17}>128</span>
                <span className={styles.text16}>&nbsp;只符合条件的宠物</span>
              </p>
              <div className={styles.container11}>
                <p className={styles.text19}>排序方式:</p>
                <div className={`${styles.imageFill2} ${styles.hoverLift}`}>
                  <img src="/image/mn4d0yj8-3qw3y4m.svg" className={styles.sVg} />
                  <div className={styles.container10}>
                    <p className={styles.text14}>最新加入</p>
                  </div>
                </div>
              </div>
            </div>
            <div ref={gridRef} className={styles.petGrid}>
              <div className={styles.autoWrapper2}>
                <div 
                  data-animate="card"
                  className={`${styles.articleCard1} ${styles.hoverLift} ${visibleCards.includes(0) ? styles.animateIn : ''}`}
                >
                  <div className={styles.frame}>
                    <div className={styles.background}>
                      <p className={styles.text20}>人气之选</p>
                    </div>
                    <div className={`${styles.button6} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yj8-yjanuvo.svg"
                        className={styles.container12}
                      />
                    </div>
                  </div>
                  <div className={styles.container15}>
                    <div className={styles.container13}>
                      <p className={styles.heading3Cooper}>Cooper</p>
                      <div className={styles.overlay}>
                        <p className={styles.text21}>2岁</p>
                      </div>
                    </div>
                    <p className={styles.text22}>金毛寻回犬混血</p>
                    <div className={styles.container14}>
                      <div className={styles.overlay2}>
                        <p className={styles.text23}>亲近孩子</p>
                      </div>
                      <div className={styles.overlay3}>
                        <p className={styles.text24}>已绝育</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div 
                  data-animate="card"
                  className={`${styles.articleCard4} ${styles.hoverLift} ${visibleCards.includes(1) ? styles.animateIn : ''}`}
                >
                  <div className={styles.frame2}>
                    <div className={`${styles.button7} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yj8-yjanuvo.svg"
                        className={styles.container12}
                      />
                    </div>
                  </div>
                  <div className={styles.container18}>
                    <div className={styles.container16}>
                      <p className={styles.heading3Oliver}>Oliver</p>
                      <div className={styles.overlay4}>
                        <p className={styles.text25}>6岁</p>
                      </div>
                    </div>
                    <p className={styles.text22}>国内短毛猫</p>
                    <div className={styles.container17}>
                      <div className={styles.overlay2}>
                        <p className={styles.text23}>高龄宠物</p>
                      </div>
                      <div className={styles.overlay5}>
                        <p className={styles.text26}>性格沉稳</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.autoWrapper3}>
                <div 
                  data-animate="card"
                  className={`${styles.articleCard2} ${styles.hoverLift} ${visibleCards.includes(2) ? styles.animateIn : ''}`}
                >
                  <div className={styles.frame3}>
                    <div className={`${styles.button7} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yj8-9p5i1nj.svg"
                        className={styles.container12}
                      />
                    </div>
                  </div>
                  <div className={styles.container21}>
                    <div className={styles.container19}>
                      <p className={styles.heading3Luna}>Luna</p>
                      <div className={styles.overlay6}>
                        <p className={styles.text27}>8个月</p>
                      </div>
                    </div>
                    <p className={styles.text22}>孟买猫</p>
                    <div className={styles.container20}>
                      <div className={styles.overlay2}>
                        <p className={styles.text23}>适宜公寓</p>
                      </div>
                      <div className={styles.overlay7}>
                        <p className={styles.text28}>已接种疫苗</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div 
                  data-animate="card"
                  className={`${styles.articleCard5} ${styles.hoverLift} ${visibleCards.includes(3) ? styles.animateIn : ''}`}
                >
                  <div className={styles.frame4}>
                    <div className={`${styles.button7} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yj8-yjanuvo.svg"
                        className={styles.container12}
                      />
                    </div>
                  </div>
                  <div className={styles.container23}>
                    <div className={styles.container22}>
                      <p className={styles.heading3Bella}>Bella</p>
                      <div className={styles.overlay}>
                        <p className={styles.text21}>3岁</p>
                      </div>
                    </div>
                    <p className={styles.text22}>法国斗牛犬</p>
                    <div className={styles.container17}>
                      <div className={styles.overlay2}>
                        <p className={styles.text23}>热爱散步</p>
                      </div>
                      <div className={styles.overlay5}>
                        <p className={styles.text26}>非常友善</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className={styles.autoWrapper4}>
                <div 
                  data-animate="card"
                  className={`${styles.articleCard3} ${styles.hoverLift} ${visibleCards.includes(4) ? styles.animateIn : ''}`}
                >
                  <div className={styles.frame5}>
                    <div className={`${styles.button7} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yj8-yjanuvo.svg"
                        className={styles.container12}
                      />
                    </div>
                  </div>
                  <div className={styles.container26}>
                    <div className={styles.container24}>
                      <p className={styles.heading3Waffles}>Waffles</p>
                      <div className={styles.overlay4}>
                        <p className={styles.text25}>4岁</p>
                      </div>
                    </div>
                    <p className={styles.text22}>彭布罗克威尔士柯基</p>
                    <div className={styles.container25}>
                      <div className={styles.overlay8}>
                        <p className={styles.text29}>已定点排便</p>
                      </div>
                      <div className={styles.overlay5}>
                        <p className={styles.text26}>精力充沛</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div 
                  data-animate="card"
                  className={`${styles.articleCard6} ${styles.hoverLift} ${visibleCards.includes(5) ? styles.animateIn : ''}`}
                >
                  <div className={styles.frame6}>
                    <div className={`${styles.button7} ${styles.hoverScale}`}>
                      <img
                        src="/image/mn4d0yj8-yjanuvo.svg"
                        className={styles.container12}
                      />
                    </div>
                  </div>
                  <div className={styles.container29}>
                    <div className={styles.container27}>
                      <p className={styles.heading3Smokey}>Smokey</p>
                      <div className={styles.overlay9}>
                        <p className={styles.text30}>1岁</p>
                      </div>
                    </div>
                    <p className={styles.text22}>俄罗斯蓝猫混血</p>
                    <div className={styles.container28}>
                      <div className={styles.overlay2}>
                        <p className={styles.text23}>调皮贪玩</p>
                      </div>
                      <div className={styles.overlay10}>
                        <p className={styles.text31}>独立</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`${styles.pagination} ${styles.animateIn}`}>
              <div className={`${styles.button8} ${styles.hoverScale}`}>
                <img
                  src="/image/mn4d0yj8-zkgpl2y.svg"
                  className={styles.container30}
                />
              </div>
              <div className={styles.container32}>
                <div className={`${styles.button9} ${styles.activePage}`}>
                  <p className={styles.text32}>1</p>
                </div>
                <div className={`${styles.button10} ${styles.hoverScale}`}>
                  <p className={styles.text33}>2</p>
                </div>
                <div className={`${styles.button10} ${styles.hoverScale}`}>
                  <p className={styles.text33}>3</p>
                </div>
                <div className={styles.container31}>
                  <p className={styles.text34}>...</p>
                </div>
                <div className={`${styles.button11} ${styles.hoverScale}`}>
                  <p className={styles.text35}>12</p>
                </div>
              </div>
              <div className={`${styles.button8} ${styles.hoverScale}`}>
                <img
                  src="/image/mn4d0yj8-osc2683.svg"
                  className={styles.container30}
                />
              </div>
            </div>
          </div>
        </div>
        <div className={styles.container37}>
          <p className={styles.text36}>Nurtured Connection</p>
          <div className={styles.container34}>
            <div className={styles.link}>
              <p className={styles.text37}>寻找宠物</p>
            </div>
            <div className={styles.link2}>
              <p className={styles.text38}>成功故事</p>
            </div>
            <div className={styles.link2}>
              <p className={styles.text38}>关于我们</p>
            </div>
            <div className={styles.link2}>
              <p className={styles.text38}>资源指南</p>
            </div>
          </div>
          <div className={styles.container36}>
            <div className={styles.button12}>
              <img
                src="/image/mn4d0yj8-ar56j81.svg"
                className={styles.container12}
              />
            </div>
            <div className={styles.button13}>
              <img
                src="/image/mn4d0yj8-7hl9x9b.svg"
                className={styles.container35}
              />
              <div className={styles.background2} />
            </div>
            <div className={styles.frame7} />
          </div>
        </div>
      </div>
      <div className={styles.container43}>
        <div className={styles.container39}>
          <p className={styles.text39}>Nurtured Connection</p>
          <div className={styles.container38}>
            <p className={styles.text40}>
              让世界变得更美好，从领养开始。今天就加入我们
              <br />
              的宠物爱好者社区吧。
            </p>
          </div>
        </div>
        <div className={styles.container40}>
          <div className={styles.link3}>
            <p className={styles.text14}>隐私政策</p>
          </div>
          <div className={styles.link3}>
            <p className={styles.text14}>服务条款</p>
          </div>
          <div className={styles.link3}>
            <p className={styles.text14}>联系支持</p>
          </div>
          <div className={styles.link4}>
            <p className={styles.text41}>成为志愿者</p>
          </div>
          <div className={styles.link3}>
            <p className={styles.text14}>捐赠支持</p>
          </div>
        </div>
        <div className={styles.container41}>
          <p className={styles.text42}>
            © 2024 Nurtured Connection 宠物领养中心。保留所有权利。
          </p>
        </div>
        <div className={`${styles.buttonFabForQuickSea2} ${styles.animateFloat}`}>
          <div className={`${styles.buttonFabForQuickSea} ${styles.hoverGlow}`}>
            <img
              src="/image/mn4d0yj8-rairs3g.svg"
              className={styles.container42}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Component;
