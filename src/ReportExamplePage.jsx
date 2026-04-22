function ReportExamplePage() {
  return (
    <div className="page report-page">
      <header className="site-header">
        <div className="container header-inner report-header-inner">
          <a href="#" className="brand">
            <img src="/favicon.png" alt="Логотип проекта" className="brand-logo" />
            <span>Проект Бессоновой Виктории</span>
          </a>
          <a href="#" className="report-back-link">← На лендинг</a>
        </div>
      </header>
      <section className="section-spacing report-page-section">
        <div className="container report-page-wrap">
          <p className="eyebrow">Пример отчета</p>
          <h1>Как выглядит итоговый отчет после AI-анализа</h1>
          <p className="section-lead">
            Расширенный пример включает KPI по звонку, фрагмент транскрипции с подсветкой
            рисков, проблемные зоны и готовые рекомендации для руководителя и оператора.
          </p>

          <div className="report-kpi-grid">
            <article className="card report-kpi">
              <span>Оценка качества</span>
              <strong>87 / 100</strong>
              <small>+6 пунктов к средней оценке недели</small>
            </article>
            <article className="card report-kpi">
              <span>Критические ошибки</span>
              <strong>3</strong>
              <small>Нужно разобрать в течение 24 часов</small>
            </article>
            <article className="card report-kpi">
              <span>Соблюдение скрипта</span>
              <strong>78%</strong>
              <small>Основной провал в финализации разговора</small>
            </article>
            <article className="card report-kpi">
              <span>Следующий шаг</span>
              <strong>Коучинг</strong>
              <small>Назначить разбор оператору и тимлиду</small>
            </article>
          </div>

          <div className="report-page-grid">
            <article className="card report-transcript-card">
              <p className="demo-title">Транскрипция разговора (mock)</p>
              <div className="transcript-feed">
                <p>
                  <b>Оператор:</b> Добрый день! Подскажите номер заказа, пожалуйста.
                </p>
                <p>
                  <b>Клиент:</b> Заказ 48291. Подскажите, когда будет доставка и можно ли
                  поменять время?
                </p>
                <p>
                  <b>Оператор:</b> Доставка запланирована на завтра, после 14:00.
                  <span className="error-inline">
                    Не уточнено, подходит ли клиенту предложенное окно.
                  </span>
                </p>
                <p>
                  <b>Клиент:</b> Мне нужно до 13:30, иначе я не смогу принять заказ.
                </p>
                <p>
                  <b>Оператор:</b> Я передам запрос в логистику.
                  <span className="error-inline">
                    Нет фиксации SLA и не подтвержден канал обратной связи.
                  </span>
                </p>
                <p>
                  <b>Клиент:</b> Когда я получу ответ?
                </p>
                <p>
                  <b>Оператор:</b> Обычно в течение дня.
                  <span className="error-inline">
                    Ответ неточный, отсутствует конкретный срок и подтверждение итогового шага.
                  </span>
                </p>
              </div>
            </article>

            <article className="card report-detail-card">
              <p className="demo-title">Итоговый отчет</p>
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
                  <li><b>00:38</b> Клиент запросил перенос времени доставки</li>
                  <li><b>01:42</b> Риск: не подтверждено удобное окно клиента</li>
                  <li><b>02:55</b> Ошибка: не зафиксирована договоренность</li>
                  <li><b>03:19</b> Завершение без четкого SLA по обратной связи</li>
                </ul>
              </div>
              <div className="report-block">
                <p className="report-block-title">Рекомендации по улучшению</p>
                <ul>
                  <li>
                    Добавить обязательный контрольный вопрос на подтверждение времени.
                    <small>Шаблон: «Правильно понимаю, вам удобно до 13:30?»</small>
                  </li>
                  <li>
                    Усилить финальный скрипт завершения разговора.
                    <small>Фиксировать действие, срок ответа и канал уведомления.</small>
                  </li>
                  <li>
                    Запустить мини-коучинг по обработке запросов на перенос доставки.
                    <small>Фокус: возражения + финализация + проверка понимания клиента.</small>
                  </li>
                </ul>
              </div>
              <div className="report-actions">
                <button type="button">Назначить разбор</button>
                <button type="button">Отправить оператору</button>
                <button type="button">Сохранить в базу обучения</button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ReportExamplePage
