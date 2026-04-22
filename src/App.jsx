import { useEffect, useState } from 'react'
import './App.css'
import ReportExamplePage from './ReportExamplePage'

const navLinks = [
  { href: '#problem', label: 'Проблема' },
  { href: '#idea', label: 'Идея решения' },
  { href: '#how-it-works', label: 'Как это работает' },
  { href: '#benefits', label: 'Польза' },
  { href: '#contacts', label: 'Контакты' },
]

const benefits = [
  {
    title: 'Меньше ручной нагрузки',
    text: 'Команда контроля качества не тратит ресурсы на рутинную проверку вручную.',
  },
  {
    title: 'Быстрее контроль',
    text: 'Результат появляется сразу после анализа, без долгого ожидания.',
  },
  {
    title: 'Прозрачная оценка',
    text: 'Единые критерии уменьшают субъективность и дают понятную картину качества.',
  },
  {
    title: 'Улучшение сервиса',
    text: 'Рекомендации по звонкам и чатам помогают быстрее повышать уровень обслуживания.',
  },
]

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <img src="/favicon.png" alt="Логотип проекта" className="brand-logo" />
          <span>Проект Бессоновой Виктории</span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-label="Открыть меню"
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`main-nav ${isOpen ? 'open' : ''}`}>
          {navLinks.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function HeroSection() {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">AI-контроль качества коммуникаций</p>
          <h1>Автоматизируйте контроль качества звонков и чатов с помощью AI</h1>
          <p className="hero-lead">
            Система автоматически анализирует коммуникации, выявляет ошибки, формирует
            оценку качества и помогает быстрее улучшать клиентский сервис без роста
            нагрузки на команду.
          </p>
          <ul className="hero-tags">
            <li>Анализ звонков и чатов</li>
            <li>Автотранскрибация</li>
            <li>Оценка качества</li>
            <li>Рекомендации</li>
          </ul>
        </div>

        <div className="hero-process">
          <p className="process-title">Простая логика автоматизации</p>
          <div className="process-icons" aria-label="Этапы автоматизации">
            <div className="icon-stage stage-1">
              <i>AUDIO</i>
              <span>Загрузка</span>
            </div>
            <div className="icon-link" />
            <div className="icon-stage stage-2">
              <i>TXT</i>
              <span>Транскрибация</span>
            </div>
            <div className="icon-link" />
            <div className="icon-stage stage-3">
              <i>AI</i>
              <span>Анализ</span>
            </div>
            <div className="icon-link" />
            <div className="icon-stage stage-4">
              <i>QA</i>
              <span>Оценка</span>
            </div>
          </div>
          <div className="automation-why">
            <p className="automation-why-title">Почему автоматизация лучше ручной проверки</p>
            <div className="why-visual">
              <div className="why-row">
                <span className="why-label">Покрытие проверок</span>
                <div className="why-bars">
                  <div>
                    <i className="dot manual" />
                    <small>Ручная</small>
                    <b style={{ '--w': '16%' }} />
                  </div>
                  <div>
                    <i className="dot auto" />
                    <small>Авто</small>
                    <b style={{ '--w': '92%' }} />
                  </div>
                </div>
              </div>
              <div className="why-row">
                <span className="why-label">Скорость обратной связи</span>
                <div className="why-icons">
                  <span className="why-chip manual">Часы/дни</span>
                  <span className="arrow">→</span>
                  <span className="why-chip auto">Минуты</span>
                </div>
              </div>
              <div className="why-row">
                <span className="why-label">Стабильность оценки</span>
                <div className="why-icons">
                  <span className="why-chip manual">Субъективно</span>
                  <span className="arrow">→</span>
                  <span className="why-chip auto">Единые правила</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HowItWorksSection() {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploaded, setIsUploaded] = useState(false)
  const [stage, setStage] = useState(0)
  const progressValue =
    stage >= 5 ? 100 : stage === 4 ? 88 : stage === 3 ? 66 : stage === 2 ? 42 : stage === 1 ? 18 : 0
  const processingText =
    stage >= 4
      ? 'Формируем итоговый отчет'
      : stage >= 3
        ? 'Анализируем критерии качества'
        : stage >= 2
          ? 'Транскрибируем разговор'
          : 'Загружаем и проверяем аудиофайл'

  useEffect(() => {
    if (!isUploaded) return

    const timers = [
      setTimeout(() => setStage(2), 1600),
      setTimeout(() => setStage(3), 3400),
      setTimeout(() => setStage(4), 5200),
      setTimeout(() => setStage(5), 7000),
      setTimeout(() => setStage(6), 7800),
    ]

    return () => timers.forEach((timer) => clearTimeout(timer))
  }, [isUploaded])

  const handleDrop = (event) => {
    event.preventDefault()
    setIsDragging(false)
    setStage(1)
    setIsUploaded(true)
  }

  return (
    <section id="how-it-works" className="section-spacing">
      <div className="container">
        <p className="eyebrow">Как это работает</p>
        <h2>Перетащите запись разговора и посмотрите, как формируется отчет</h2>
        <p className="demo-intro">
          Сценарий демонстрации: сначала загрузка файла, затем обработка, после чего
          одновременно показываются транскрипция и итоговый отчет с мок-данными.
        </p>
        <div className="how-demo">
          {!isUploaded && (
            <div className={`demo-upload ${stage === 0 ? 'demo-upload-only' : ''}`}>
              <p className="demo-title">Шаг 1. Файл разговора</p>
              <div className="step-one-layout">
                <div className="step-help-inline">
                  <p className="demo-step-help">
                    Возьмите аудиофайл и перетащите его в зону загрузки справа.
                  </p>
                  <div className="drag-hint" aria-hidden="true">
                    <span>Зажмите и перетащите</span>
                  </div>
                </div>
                <div className="flow-arrow" aria-hidden="true">→</div>
                <div
                  className={`audio-file-chip ${!isUploaded ? 'demo-animated' : ''}`}
                  draggable
                  onDragStart={() => setIsDragging(true)}
                  onDragEnd={() => setIsDragging(false)}
                >
                  <div className="file-badge">MP3</div>
                  <b>call_2026_04_22.mp3</b>
                  <small>Аудиозапись разговора • 4:18</small>
                </div>
                <div className="flow-arrow" aria-hidden="true">→</div>
                <div
                  className={`dropzone ${!isUploaded ? 'drag-demo' : ''} ${isDragging ? 'dragging' : ''} ${isUploaded ? 'uploaded' : ''}`}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={handleDrop}
                >
                  {isUploaded ? 'Файл загружен в обработку' : 'Перенесите аудиофайл сюда'}
                </div>
              </div>
              {!isUploaded && <small className="dropzone-tip">Поддерживается формат: mp3, wav</small>}
            </div>
          )}

          {stage >= 1 && stage < 6 && (
            <div className={`demo-processing card ${isUploaded ? 'solo' : ''} ${stage === 5 ? 'completed' : ''}`}>
              <p className="demo-title">Шаг 2. Обработка AI</p>
              <div className="processing-loader">
                <div className="loader-head">
                  <span>Идет обработка файла</span>
                  <b>{progressValue}%</b>
                </div>
                <div className="loader-track">
                  <i style={{ '--w': `${progressValue}%` }} />
                </div>
              </div>
              <p className="processing-status">
                <span className="processing-dot" />
                {processingText}
                <em className="processing-dots">...</em>
              </p>
            </div>
          )}

          {stage >= 6 && (
            <div className="demo-transcript card visible">
              <p className="demo-title">Шаг 3. Транскрипция (mock)</p>
              <div className="transcript-feed">
                <p>
                  <b>Оператор:</b> Добрый день! Подскажите номер заказа, пожалуйста.
                </p>
                <p>
                  <b>Клиент:</b> Заказ 48291, подскажите, когда будет доставка и можно ли
                  изменить время?
                </p>
                <p>
                  <b>Оператор:</b> Проверяю информацию... Да, заказ передан в доставку,
                  ориентировочно завтра после 14:00.
                </p>
                <p>
                  <b>Клиент:</b> Мне неудобно после 14:00, я буду дома только до 13:30.
                  Можно перенести на утро?
                </p>
                <p>
                  <b>Оператор:</b> По системе вижу доставку на завтра, во второй половине дня.
                  <span className="error-inline">
                    Не уточнено точное окно доставки и не подтверждено удобное время клиента.
                  </span>
                </p>
                <p>
                  <b>Клиент:</b> Для меня это критично, потому что потом меня не будет дома.
                </p>
                <p>
                  <b>Оператор:</b> Понимаю вас. Я направлю запрос в логистику на изменение
                  интервала доставки.
                </p>
                <p>
                  <b>Клиент:</b> Мне важно до 14:00, иначе не смогу принять заказ.
                </p>
                <p>
                  <b>Оператор:</b> Я передам в службу доставки.
                  <span className="error-inline">
                    Не зафиксирована договоренность и отсутствует финальное подтверждение.
                  </span>
                </p>
                <p>
                  <b>Клиент:</b> Когда мне ожидать ответ по переносу?
                </p>
                <p>
                  <b>Оператор:</b> Обычно подтверждение приходит в течение дня, но точное
                  время сейчас не подскажу.
                  <span className="error-inline">
                    Не обозначен SLA и не подтвержден канал, куда придет уведомление.
                  </span>
                </p>
                <p>
                  <b>Клиент:</b> Хорошо, жду подтверждение в чате.
                </p>
                <p>
                  <b>Оператор:</b> Благодарю за обращение, хорошего дня!
                  <span className="error-inline">
                    Завершение диалога выполнено без фиксации SLA по времени обратной связи.
                  </span>
                </p>
              </div>
            </div>
          )}

          {stage >= 6 && (
            <div className="demo-report card visible">
              <p className="demo-title">Шаг 4. Итоговый отчет</p>
              <div className="mini-score">
                <span>Оценка качества</span>
                <strong>87 / 100</strong>
              </div>
              <div className="report-block">
                <p className="report-block-title">Оценка по критериям</p>
                <div className="criteria-grid">
                  <div><span>Скрипт</span><b>78</b></div>
                  <div><span>Эмпатия</span><b>84</b></div>
                  <div><span>Возражения</span><b>62</b></div>
                  <div><span>Финализация</span><b>55</b></div>
                </div>
              </div>
              <div className="report-block">
                <p className="report-block-title">Таймлайн звонка</p>
                <ul className="timeline-list">
                  <li><b>00:38</b> Клиент уточнил сроки доставки</li>
                  <li><b>01:42</b> Риск: не уточнено удобное время клиента</li>
                  <li><b>02:55</b> Ошибка: не зафиксирована договоренность</li>
                </ul>
              </div>
              <div className="report-block">
                <p className="report-block-title">Выявленные ошибки</p>
                <ul>
                  <li>
                    Не подтверждено точное окно доставки после запроса клиента
                    <small>Фрагмент: «на завтра, во второй половине дня»</small>
                  </li>
                  <li>
                    Не зафиксирована договоренность в завершении разговора
                    <small>Фрагмент: «я передам в службу доставки»</small>
                  </li>
                  <li>
                    Отсутствует проверка понимания у клиента
                    <small>Фрагмент: нет контрольного вопроса «верно ли я вас понял?»</small>
                  </li>
                </ul>
              </div>
              <div className="report-block">
                <p className="report-block-title">Проблемные зоны</p>
                <ul>
                  <li>Работа с ожиданиями клиента по срокам и времени доставки</li>
                  <li>Финализация разговора и фиксация следующего шага</li>
                  <li>Полнота консультации по изменению условий доставки</li>
                </ul>
              </div>
              <div className="report-block">
                <p className="report-block-title">Top-3 причины снижения оценки</p>
                <ul>
                  <li>Не подтверждено новое время доставки</li>
                  <li>Нет контрольного вопроса на понимание клиента</li>
                  <li>Слабое завершение разговора без фиксации шага</li>
                </ul>
              </div>
              <div className="report-block">
                <p className="report-block-title">Рекомендации по улучшению</p>
                <ul>
                  <li>
                    Добавить обязательный блок уточнения времени:
                    <small>«Правильно понимаю, вам нужна доставка до 14:00?»</small>
                  </li>
                  <li>
                    Усилить финальный скрипт:
                    <small>подтверждение действия, срок обратной связи и канал контакта.</small>
                  </li>
                  <li>
                    Ввести контрольный чек-лист финала звонка для операторов
                    <small>3 пункта перед завершением каждого диалога.</small>
                  </li>
                </ul>
              </div>
              <div className="report-actions">
                <button type="button">Назначить разбор</button>
                <button type="button">Отправить оператору</button>
                <button type="button">Добавить в обучение</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function App() {
  const [isReportPage, setIsReportPage] = useState(window.location.hash === '#report-example')

  useEffect(() => {
    const handleHashChange = () => setIsReportPage(window.location.hash === '#report-example')
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (isReportPage) {
    return <ReportExamplePage />
  }

  return (
    <div className="page">
      <Header />
      <HeroSection />

      <section id="problem" className="section-spacing problem-dark">
        <div className="container">
          <p className="eyebrow">Проблема</p>
          <h2>Ручной контроль качества занимает много ресурсов</h2>
          <p className="section-lead">
            При ручной проверке контролируется только часть коммуникаций. Это снижает
            скорость обратной связи, повышает стоимость контроля и мешает стабильно
            улучшать клиентский сервис.
          </p>
          <div className="problem-layout-clear">
            <div className="problem-column">
              <p className="problem-column-title">Почему ручной контроль не работает на масштабе</p>
              <article className="card problem-card problem-risk">
                <h3>1. Проверяется только часть диалогов</h3>
                <p>Специалисты физически не успевают прослушать весь поток обращений.</p>
                <strong>Под контролем остается лишь 5-10% коммуникаций</strong>
              </article>
              <article className="card problem-card problem-delay">
                <h3>2. Обратная связь приходит слишком поздно</h3>
                <p>Ошибки выявляются спустя дни, когда момент для корректировки уже упущен.</p>
                <strong>Оператор получает фидбэк с задержкой</strong>
              </article>
              <article className="card problem-card problem-cost">
                <h3>3. При росте объема растут и расходы</h3>
                <p>Чтобы проверять больше звонков, приходится увеличивать ручную нагрузку команды.</p>
                <strong>Контроль качества становится дороже для бизнеса</strong>
              </article>
            </div>
            <div className="problem-column">
              <p className="problem-column-title">Как это влияет на бизнес</p>
              <div className="problem-impact-chain">
                <span>Ошибка в диалоге</span>
                <span>Слабый клиентский сервис</span>
                <span>Потеря лояльности</span>
                <span>Финансовые потери</span>
              </div>
              <div className="problem-impact-item problem-main-conclusion">
                <span>Главный вывод</span>
                <p>
                  Ручной подход не дает полной и быстрой картины качества, поэтому компании
                  сложно системно управлять качеством и масштабировать сервис.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="idea" className="section-spacing alt-bg">
        <div className="container idea-layout">
          <div>
            <p className="eyebrow">Идея решения</p>
            <h2>AI автоматизирует контроль качества коммуникаций</h2>
            <p className="section-lead">
              Вместо ручной проверки система сама анализирует звонки и чаты, выявляет
              ошибки, формирует оценку качества и дает рекомендации по улучшению.
              Руководитель получает прозрачную картину по каждому диалогу, а команда
              быстрее внедряет корректировки и повышает уровень сервиса.
            </p>
            <a href="#report-example" className="idea-report-button idea-report-button-inline">
              Открыть пример отчета
            </a>
          </div>
          <div className="idea-image card">
            <img src="/Prima.png" alt="Схема AI-анализа звонков и чатов" />
          </div>
        </div>
      </section>

      <HowItWorksSection />

      <section id="benefits" className="section-spacing alt-bg">
        <div className="container">
          <p className="eyebrow">Польза для бизнеса</p>
          <h2>Что дает автоматизация контроля качества</h2>
          <div className="benefits-grid">
            {benefits.map((item) => (
              <article key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contacts" className="cta-section section-spacing">
        <div className="container cta-center">
          <h2>Готовы обсудить пилот автоматизации контроля качества?</h2>
          <p className="section-lead">
            Покажем, как система работает на ваших звонках и чатах, и предложим
            удобный формат запуска.
          </p>
          <a
            className="cta-telegram-button"
            href="https://t.me/bessonovavi"
            target="_blank"
            rel="noreferrer"
          >
            Связаться
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-simple">
          <strong>Проект Бессоновой Виктории</strong>
          <p>AI-автоматизация контроля качества звонков и чатов</p>
        </div>
        <p className="copyright">
          © 2026 Проект Бессоновой Виктории.{' '}
          <a
            className="developer-link"
            href="https://t.me/bessonovnikita"
            target="_blank"
            rel="noreferrer"
          >
            Developer Bessonov
          </a>
          .
        </p>
      </footer>
    </div>
  )
}

export default App
