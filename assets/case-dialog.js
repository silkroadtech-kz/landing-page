document.addEventListener('DOMContentLoaded', () => {
	const dialog = document.querySelector('#case-dialog')
	if (!dialog || !dialog.showModal) return

	const en = document.documentElement.lang === 'en'
	const t = (ru, english) => en ? english : ru
	const platform = t('Перейти на платформу', 'Open platform')
	const website = t('Сайт компании', 'Company website')
	const projects = {
		imbc: {
			title: t('Локализация нефтегазового машиностроения', 'Localizing oil and gas equipment production'),
			task: t('Помочь заказчикам оценивать поставщиков, а производителям — планировать выпуск оборудования с учётом спроса.',
				'Help buyers assess suppliers and manufacturers plan production around expected demand.'),
			work: t('Объединили реестр производителей, каталог продукции и прогнозы спроса. Подключили внешние реестры и разделили доступ к данным по ролям.',
				'Connected the manufacturer directory, product catalog and demand forecasts to external registries. Set up separate data access for each role.'),
			result: t('Заказчики могут проверять поставщиков и вести программы локализации на одной платформе. Интерфейс доступен на трёх языках.',
				'Buyers can verify suppliers and manage localization programs on one platform, available in three languages.'),
			link: platform,
			color: '#e1eaf7',
			// Both portal forms occupy the right-hand pane.
			focusX: 0.71,
			screens: [
				[t('/assets/cases/screens/login-ru.webp', '/assets/cases/screens/login-en.webp'), t('Вход в портал', 'Portal sign-in')],
				[t('/assets/cases/screens/reg-ru.webp', '/assets/cases/screens/reg-en.webp'), t('Регистрация производителя', 'Manufacturer registration')]
			]
		},
		kmg: {
			title: t('Охрана труда в «КазМунайГаз»', 'Workplace safety at KazMunayGas'),
			task: t('Объединить учёт периодических медосмотров (ПМО), выдачи средств индивидуальной защиты (СИЗ) и мероприятий по охране труда.',
				'Bring periodic medical exams, personal protective equipment (PPE) distribution and safety measures into one system.'),
			work: t('Провели бизнес-анализ процессов охраны труда. Разработали веб-платформу и мобильные приложения для Android и iOS.',
				'Conducted a business analysis of workplace safety processes and developed a web platform and mobile apps for Android and iOS.'),
			result: t('Платформа рассчитана на 16 000 пользователей. Специалисты видят, кто прошёл медосмотр, кому выдали СИЗ и какие мероприятия ещё предстоит выполнить.',
				'The platform supports 16,000 users. Safety teams can track completed exams, PPE issued to workers and outstanding safety measures.'),
			link: platform,
			color: '#dceef6',
			// Public HSE KMG screenshots: https://apps.apple.com/kz/app/hse-kmg/id6466582705
			screens: [
				['/assets/cases/screens/kmg-ios-2.webp', t('Главный экран приложения', 'App home screen')],
				['/assets/cases/screens/kmg-ios-3.webp', t('Карта «Қорғау»', 'Qorgau card')],
				['/assets/cases/screens/kmg-ios-4.webp', t('Анкета командируемого работника', 'Business trip questionnaire')],
				['/assets/cases/screens/kmg-ios-1.webp', t('Вход в HSE KMG', 'HSE KMG sign-in')]
			]
		},
		orkenlink: {
			title: t('Карьерная платформа для студентов', 'A career platform for students'),
			task: t('Помочь студентам найти первого работодателя, а компаниям — собрать кадровый резерв.', 'Help students find their first employer and companies build a talent pool.'),
			work: t('Разработали платформу для поиска карьерных возможностей и подбора кандидатов.', 'Built a platform for exploring career opportunities and matching candidates with employers.'),
			result: t('Студенты могут искать подходящие предложения, а работодатели — вести базу потенциальных сотрудников.', 'Students can explore opportunities while employers keep track of potential hires.'),
			link: platform,
			color: '#e7ecff',
			screens: [['/assets/cases/screens/orkenlink.webp', t('Главная страница Orkenlink', 'Orkenlink home page')]]
		},
		teplo: {
			title: t('Подбор инженерного оборудования', 'Engineering equipment selection'),
			task: t('Упростить подбор насосов и теплообменников под параметры объекта.', 'Simplify the selection of pumps and heat exchangers for each facility.'),
			work: t('Разработали конфигуратор, который подбирает оборудование по заданным параметрам и формирует проектную документацию.', 'Developed a configurator that matches equipment to technical requirements and generates project documents.'),
			result: t('Инженер вводит параметры один раз и получает подходящие модели вместе с комплектом документов.', 'Engineers enter specifications once and receive matching models and a complete set of documents.'),
			color: '#f5e7e4',
			screens: [['/assets/cases/screens/config.webp', t('Конфигуратор оборудования', 'Equipment configurator')]]
		},
		aiva: {
			title: t('ИИ в продажах строительной компании', 'AI for a construction sales team'),
			task: t('Снизить нагрузку на колл-центр и увеличить долю клиентов, которые приходят на встречу.', 'Reduce the call center workload and increase the share of clients who attend appointments.'),
			work: t('Вместе с AIVA внедрили ботов на каждом этапе продаж и настроили ИИ-мониторинг работы операторов с отчётами.', 'Partnered with AIVA to deploy bots across the sales funnel and add AI monitoring and reporting for call center performance.'),
			result: t('Конверсия в посещение выросла на 30%, затраты на колл-центр снизились.', 'Visit conversion increased by 30% and call center costs fell.'),
			link: t('Обсудить проект', 'Discuss a project'),
			color: '#e4f2d4',
			stat: t('Рост конверсии в посещение', 'Increase in visit conversion'),
			screens: []
		},
		ast: {
			title: t('Сайт производителя электрооборудования', 'An electrical equipment manufacturer’s website'),
			task: t('Представить оборудование казахстанского завода заказчикам из Казахстана и других стран СНГ.', 'Showcase a Kazakh manufacturer’s products to buyers across Kazakhstan and the CIS.'),
			work: t('Разработали сайт с каталогом трансформаторных подстанций и распределительных устройств на 0,4–500 кВ.', 'Built a website with a catalog of transformer substations and switchgear rated from 0.4 to 500 kV.'),
			result: t('Заказчик может изучить продукцию и отправить проект на расчёт прямо с сайта.', 'Customers can browse products and submit a project for a quote directly on the website.'),
			color: '#f3eadf',
			screens: [['/assets/cases/screens/ast.webp', website]]
		},
		contentflow: {
			title: t('Подготовка и публикация постов с ИИ', 'AI-assisted social media publishing'),
			task: t('Адаптировать одну идею для нескольких соцсетей и сохранить стиль бренда.', 'Adapt one idea for multiple social networks while keeping a consistent brand voice.'),
			work: t('Создали собственный сервис, который превращает текст и голосовые заметки в посты. Добавили аналитику конкурентов и интеграцию по протоколу MCP.', 'Built our own service to turn text and voice notes into posts, with competitor analytics and MCP integration.'),
			result: t('Автор получает версии поста для Telegram, Instagram, LinkedIn и TikTok и может запланировать публикации.', 'Creators can generate and schedule posts for Telegram, Instagram, LinkedIn and TikTok.'),
			link: platform,
			color: '#ebe6f9',
			screens: [['/assets/contentflow-landing.webp', t('Главная страница ContentFlow', 'ContentFlow home page')]]
		},
		esutd: {
			title: t('Единая система управления транспортными документами', 'Unified transport document management system'),
			task: t('Спроектировать интерфейс государственной платформы и организовать работу над её развитием.', 'Design a government platform’s interface and coordinate product development.'),
			work: t('Разработали UX/UI, собрали требования, согласовали приоритеты и координировали работу команд.', 'Designed the user experience and interface, gathered requirements, set priorities and coordinated teams.'),
			result: t('Команды получили согласованные макеты и порядок внедрения изменений в систему.', 'Teams gained a shared set of interface designs and clear priorities for implementation.'),
			link: platform,
			color: '#dfeaf8',
			screens: [['/assets/cases/screens/esutd.webp', t('Главная страница ЕСУТД', 'Platform home page')]]
		},
		kzprovider: {
			title: t('Каталог промышленных компонентов', 'Industrial components catalog'),
			task: t('Представить ассортимент гидравлики и пневматики для горнодобывающих и промышленных предприятий Казахстана.', 'Present hydraulic and pneumatic components to mining and industrial companies in Kazakhstan.'),
			work: t('Разработали корпоративный сайт и систематизировали продукцию в каталоге по международным стандартам.', 'Built a corporate website and organized the product catalog according to international standards.'),
			result: t('Покупатели могут изучить ассортимент и запросить прайс-лист у поставщика.', 'Buyers can explore the range and request a price list from the supplier.'),
			color: '#f6ead9',
			screens: [['/assets/cases/screens/kzprovider.webp', website]]
		},
		agts: {
			title: t('Сайт поставщика технической и газовой серы', 'A website for an industrial sulfur supplier'),
			task: t('Дать закупщикам доступ к продукции и сертификатам поставщика на трёх языках.', 'Give buyers access to products and supplier certificates in three languages.'),
			work: t('Создали многоязычный каталог и добавили форму запроса коммерческого предложения.', 'Developed a multilingual catalog with a quote request form.'),
			result: t('Покупатель может проверить сертификаты и отправить запрос на поставку с одной площадки.', 'Buyers can review certificates and request a quote on the same website.'),
			color: '#f8efce',
			screens: [['/assets/cases/screens/agts.webp', website]]
		},
		dia: {
			title: t('Технический аудит за 10 дней', 'A technical audit in 10 days'),
			task: t('Выявить технические риски в цифровых системах международного холдинга.', 'Identify technical risks in an international holding company’s digital systems.'),
			work: t('Изучили архитектуру и работу систем DIA Holding, оценили риски и расставили приоритеты для доработок.', 'Reviewed DIA Holding’s architecture and systems, assessed risks and prioritized improvements.'),
			result: t('Через 10 дней команда холдинга получила отчёт с картой рисков и планом улучшений.', 'In 10 days, the team received a report with a risk map and a prioritized improvement plan.'),
			color: '#dcefe5',
			screens: [['/assets/cases/screens/dia.webp', website]]
		}
	}

	const find = selector => dialog.querySelector(selector)
	const body = find('.case-dialog__body')
	const gallery = find('.case-gallery')
	const view = find('.case-gallery__view')
	const image = view.querySelector('img')
	const frame = view.querySelector('.case-gallery__frame')
	const caption = gallery.querySelector('figcaption')
	const prev = find('.case-gallery__prev')
	const next = find('.case-gallery__next')
	const stat = find('.case-gallery__stat')
	const close = find('.case-dialog__close')
	const link = find('.case-dialog__link')
	let screens = []
	let index = 0
	let focusX = 0.5
	let scrollTop = 0
	let startTouch

	close.setAttribute('aria-label', t('Закрыть', 'Close'))
	prev.setAttribute('aria-label', t('Предыдущий скриншот', 'Previous screenshot'))
	next.setAttribute('aria-label', t('Следующий скриншот', 'Next screenshot'))

	function showScreen(number) {
		if (!screens.length) return
		index = (number + screens.length) % screens.length
		const [src, label] = screens[index]
		image.src = src
		image.alt = label
		caption.querySelector('span').textContent = screens.length > 1
			? (index + 1) + ' / ' + screens.length + ' · ' + label : label
	}

	function expand(enabled) {
		if (enabled) scrollTop = body.scrollTop
		dialog.classList.toggle('is-expanded', enabled)
		view.setAttribute('aria-expanded', String(enabled))
		view.querySelector('path').setAttribute('d', enabled
			? 'M10 4v6H4M20 10h-6V4M14 20v-6h6M4 14h6v6'
			: 'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6')
		frame.scrollLeft = frame.scrollWidth * focusX - frame.clientWidth / 2
		view.setAttribute('aria-label', enabled ? t('Уменьшить', 'Zoom out') : t('Увеличить скриншот', 'Enlarge screenshot'))
		body.scrollTop = enabled ? 0 : scrollTop
	}

	function setCaseUrl(id) {
		const url = new URL(location.href)
		if (id) url.searchParams.set('case', id)
		else url.searchParams.delete('case')
		history.replaceState(history.state, '', url)
	}

	function openCase(card, id) {
		const project = projects[id]
		const client = card.querySelector('.case__name')
		const logo = card.querySelector('.case__logo').cloneNode(true)
		logo.setAttribute('aria-hidden', 'true')
		const name = document.createElement('span')
		name.textContent = client.textContent.trim()
		find('.case__client').replaceChildren(logo, name)
		find('#case-heading').textContent = project.title
		const details = find('dl')
		details.replaceChildren()
		for (const [label, text] of [
			[t('Задача', 'Challenge'), project.task],
			[t('Что сделали', 'Our work'), project.work],
			[t('Результат', 'Result'), project.result]
		]) {
			const heading = document.createElement('dt')
			const paragraph = document.createElement('dd')
			heading.textContent = label
			paragraph.textContent = text
			details.append(heading, paragraph)
		}
		link.href = client.href || t('/#contacts', '/en/#contacts')
		link.target = client.href ? '_blank' : '_self'
		link.querySelector('span').textContent = project.link || t('Открыть сайт', 'Visit website')

		gallery.style.setProperty('--tint', project.color)
		gallery.classList.toggle('case-gallery--phone', id === 'kmg')
		screens = project.screens
		focusX = project.focusX ?? 0.5
		prev.hidden = next.hidden = screens.length < 2
		view.hidden = caption.hidden = !screens.length
		stat.hidden = !!screens.length
		stat.querySelector('span').textContent = project.stat || ''
		showScreen(0)
		scrollTop = 0
		expand(false)
		dialog.showModal()
		body.scrollTop = 0
		setCaseUrl(id)
	}

	prev.addEventListener('click', () => showScreen(index - 1))
	next.addEventListener('click', () => showScreen(index + 1))
	view.addEventListener('click', () => expand(!dialog.classList.contains('is-expanded')))
	view.addEventListener('touchstart', event => {
		startTouch = event.touches.length === 1 ? event.touches[0] : null
	}, { passive: true })
	view.addEventListener('touchend', event => {
		if (!startTouch || screens.length < 2 || frame.scrollWidth > frame.clientWidth) return
		const dx = event.changedTouches[0].clientX - startTouch.clientX
		const dy = event.changedTouches[0].clientY - startTouch.clientY
		if (Math.abs(dx) > Math.max(45, Math.abs(dy))) showScreen(index + (dx < 0 ? 1 : -1))
	}, { passive: true })
	dialog.addEventListener('keydown', event => {
		if (screens.length < 2 || event.altKey || event.metaKey || event.ctrlKey) return
		if (event.key === 'ArrowLeft') showScreen(index - 1)
		if (event.key === 'ArrowRight') showScreen(index + 1)
	})
	dialog.addEventListener('cancel', event => {
		if (dialog.classList.contains('is-expanded')) {
			event.preventDefault()
			expand(false)
		}
	})
	close.addEventListener('click', () => dialog.close())
	dialog.addEventListener('click', event => {
		if (event.target === dialog) dialog.close()
	})
	dialog.addEventListener('close', () => setCaseUrl(null))

	const requested = new URLSearchParams(location.search).get('case')
	for (const card of document.querySelectorAll('.cases__grid .case')) {
		const id = card.querySelector('.case__title').dataset.i18n.split('.')[1]
		if (!projects[id]) continue
		const button = document.querySelector('#case-trigger').content.firstElementChild.cloneNode(true)
		const label = t('Смотреть кейс', 'View case study')
		button.querySelector('span').textContent = label
		button.setAttribute('aria-label', label + ' — ' + card.querySelector('.case__name').textContent.trim())
		button.addEventListener('click', () => openCase(card, id))
		card.append(button)
		if (id === requested) openCase(card, id)
	}
})
