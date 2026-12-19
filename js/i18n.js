(function (global) {
  var LANG_KEY = 'vkusno_lang';
  var LANGS = ['kk', 'ru', 'en'];

  var DICT = {
    // navigation
    'nav.home': { kk: 'Басты бет', ru: 'Главная', en: 'Home' },
    'nav.search': { kk: 'Іздеу', ru: 'Поиск', en: 'Search' },
    'nav.favorites': { kk: 'Таңдаулылар', ru: 'Избранное', en: 'Favorites' },
    'nav.shopping': { kk: 'Сатып алу тізімі', ru: 'Список покупок', en: 'Shopping list' },
    'nav.shopping.short': { kk: 'Тізім', ru: 'Список', en: 'List' },
    'nav.planner': { kk: 'Апта мәзірі', ru: 'Меню на неделю', en: 'Meal planner' },
    'nav.planner.short': { kk: 'Апта', ru: 'Неделя', en: 'Week' },
    'nav.profile': { kk: 'Профиль', ru: 'Профиль', en: 'Profile' },

    // common buttons / labels
    'btn.login': { kk: 'Кіру', ru: 'Войти', en: 'Log in' },
    'btn.register': { kk: 'Тіркелу', ru: 'Регистрация', en: 'Sign up' },
    'btn.logout': { kk: 'Аккаунттан шығу', ru: 'Выйти из аккаунта', en: 'Log out' },
    'btn.save': { kk: 'Сақтау', ru: 'Сохранить', en: 'Save' },
    'btn.cancel': { kk: 'Бас тарту', ru: 'Отмена', en: 'Cancel' },
    'btn.delete': { kk: 'Жою', ru: 'Удалить', en: 'Delete' },
    'btn.addRecipe': { kk: '+ Рецепт қосу', ru: '+ Добавить рецепт', en: '+ Add recipe' },
    'btn.createAccount': { kk: 'Аккаунт құру', ru: 'Создать аккаунт', en: 'Create account' },
    'btn.continueGuest': { kk: 'Қонақ ретінде жалғастыру', ru: 'Продолжить как гость', en: 'Continue as guest' },
    'btn.editProfile': { kk: 'Профильді өңдеу', ru: 'Редактировать профиль', en: 'Edit profile' },
    'btn.myRecipes': { kk: 'Менің рецепттерім', ru: 'Мои рецепты', en: 'My recipes' },
    'btn.approve': { kk: 'Бекіту', ru: 'Одобрить', en: 'Approve' },
    'btn.reject': { kk: 'Қабылдамау', ru: 'Отклонить', en: 'Reject' },
    'btn.block': { kk: 'Бұғаттау', ru: 'Заблокировать', en: 'Block' },
    'btn.unblock': { kk: 'Ашу', ru: 'Разблокировать', en: 'Unblock' },
    'btn.send': { kk: 'Жіберу', ru: 'Отправить', en: 'Send' },
    'btn.back': { kk: '← Рецепттерге оралу', ru: '← Назад к рецептам', en: '← Back to recipes' },
    'btn.cookStart': { kk: '▶ Дайындауды бастау', ru: '▶ Начать готовить', en: '▶ Start cooking' },
    'btn.deleteRecipe': { kk: 'Рецептті жою', ru: 'Удалить рецепт', en: 'Delete recipe' },
    'btn.submitComment': { kk: 'Пікір қалдыру', ru: 'Оставить отзыв', en: 'Post comment' },
    'btn.addToShopping': { kk: '🛒 Сатып алу тізіміне қосу', ru: '🛒 Добавить в список покупок', en: '🛒 Add to shopping list' },
    'btn.clearChecked': { kk: 'Белгіленгенді өшіру', ru: 'Удалить отмеченное', en: 'Clear checked' },
    'btn.clearAll': { kk: 'Барлығын тазалау', ru: 'Очистить всё', en: 'Clear all' },
    'btn.clearPlan': { kk: 'Апта мәзірін тазалау', ru: 'Очистить меню недели', en: 'Clear weekly plan' },
    'heading.mealPlannerClear': { kk: 'Апта мәзірін тазалау', ru: 'Очистить меню недели', en: 'Clear weekly plan' },
    'btn.clear': { kk: 'Тазалау', ru: 'Очистить', en: 'Clear' },
    'shopping.collectedSuffix': { kk: ' жинақталды', ru: ' собрано', en: ' collected' },
    'shopping.clearListTitle': { kk: 'Тізімді тазалау', ru: 'Очистить список', en: 'Clear list' },
    'shopping.clearListBody': { kk: 'Сатып алу тізіміндегі барлық элементті өшіруге сенімдісіз бе?', ru: 'Удалить все пункты из списка покупок?', en: 'Delete all items from the shopping list?' },
    'planner.clearBody': { kk: 'Барлық күннен рецепттерді алып тастауға сенімдісіз бе?', ru: 'Удалить рецепты со всех дней?', en: 'Remove the recipes from all days?' },
    'toast.notAdded': { kk: 'Қосылмады', ru: 'Не добавлено', en: 'Not added' },
    'toast.addedSuccess': { kk: 'Тізімге қосылды!', ru: 'Добавлено в список!', en: 'Added to the list!' },
    'planner.addedToast': {
      kk: '{count} рецепттен {added} жаңа ингредиент қосылды.',
      ru: 'Добавлено {added} новых ингредиентов из {count} рецептов.',
      en: 'Added {added} new ingredients from {count} recipes.',
    },
    'shopping.addedToastBody': {
      kk: '{added} жаңа ингредиент қосылды',
      ru: 'добавлено новых ингредиентов: {added}',
      en: '{added} new ingredients added',
    },
    'shopping.alreadyThere': { kk: 'Бұл рецепт ингредиенттері тізімде бар', ru: 'Ингредиенты этого рецепта уже в списке', en: 'This recipe’s ingredients are already on the list' },
    'btn.addToPlan': { kk: '🛒 Сатып алу тізіміне қосу', ru: '🛒 Добавить в список покупок', en: '🛒 Add to shopping list' },
    'btn.backToAdmin': { kk: '← Әкімшілік панеліне оралу', ru: '← Назад в панель администратора', en: '← Back to admin panel' },
    'btn.backToProfile': { kk: '← Профильге оралу', ru: '← Назад в профиль', en: '← Back to profile' },
    'btn.open': { kk: 'Ашу', ru: 'Открыть', en: 'Open' },

    'field.email': { kk: 'Email', ru: 'Email', en: 'Email' },
    'field.password': { kk: 'Құпиясөз', ru: 'Пароль', en: 'Password' },
    'field.name': { kk: 'Аты', ru: 'Имя', en: 'Name' },
    'field.category': { kk: 'Категория', ru: 'Категория', en: 'Category' },
    'field.season': { kk: 'Маусым (міндетті емес)', ru: 'Сезон (необязательно)', en: 'Season (optional)' },
    'field.seasonAny': { kk: 'Барлық маусымға', ru: 'На любой сезон', en: 'Any season' },
    'season.winter': { kk: '❄️ Қыс', ru: '❄️ Зима', en: '❄️ Winter' },
    'season.spring': { kk: '🌱 Көктем', ru: '🌱 Весна', en: '🌱 Spring' },
    'season.summer': { kk: '☀️ Жаз', ru: '☀️ Лето', en: '☀️ Summer' },
    'season.autumn': { kk: '🍂 Күз', ru: '🍂 Осень', en: '🍂 Autumn' },
    'filter.season': { kk: 'Маусым', ru: 'Сезон', en: 'Season' },
    'sort.newest': { kk: 'Ең жаңа', ru: 'Сначала новые', en: 'Newest' },
    'sort.rating': { kk: 'Ең жоғары бағаланған', ru: 'По рейтингу', en: 'Top rated' },
    'sort.fastest': { kk: 'Ең жылдам', ru: 'Самые быстрые', en: 'Fastest' },
    'difficulty.easy': { kk: '🟢 Жеңіл', ru: '🟢 Легко', en: '🟢 Easy' },
    'difficulty.medium': { kk: '🟡 Орташа', ru: '🟡 Средне', en: '🟡 Medium' },
    'difficulty.hard': { kk: '🔴 Күрделі', ru: '🔴 Сложно', en: '🔴 Hard' },
    'label.difficulty': { kk: 'Күрделілік', ru: 'Сложность', en: 'Difficulty' },
    'mealslot.breakfast': { kk: 'Таңғы ас', ru: 'Завтрак', en: 'Breakfast' },
    'mealslot.lunch': { kk: 'Түскі ас', ru: 'Обед', en: 'Lunch' },
    'mealslot.dinner': { kk: 'Кешкі ас', ru: 'Ужин', en: 'Dinner' },
    'favorites.searchPlaceholder': { kk: 'Таңдаулылар ішінен іздеу...', ru: 'Поиск по избранному...', en: 'Search favorites...' },
    'field.time': { kk: 'Дайындау уақыты', ru: 'Время приготовления', en: 'Cooking time' },
    'field.description': { kk: 'Дайындау сипаттамасы', ru: 'Описание приготовления', en: 'Recipe description' },
    'field.messageTo': { kk: 'Алушы', ru: 'Получатель', en: 'Recipient' },
    'field.messageText': { kk: 'Хабарлама мәтіні', ru: 'Текст сообщения', en: 'Message text' },
    'field.recipeTitle': { kk: 'Рецепт атауы', ru: 'Название рецепта', en: 'Recipe title' },
    'btn.submitRecipe': { kk: 'Рецепт қосу', ru: 'Добавить рецепт', en: 'Add recipe' },
    'hint.timeFormat': { kk: 'Сан + "мин" немесе "сағат" түрінде жазыңыз — фильтр осылай жұмыс істейді', ru: 'Укажите число + «мин» или «час» — фильтр работает по этому формату', en: 'Write a number + "min" or "hour" — the filter relies on this format' },
    'hint.descriptionFormat': { kk: 'Рецепт беті әдемі көрінуі үшін дәл осы форматпен жазыңыз: "Ингредиенттер:" және "Дайындау:" деген сөздерден кейін тізім', ru: 'Чтобы страница рецепта выглядела красиво, пишите в этом формате: списки после слов «Ингредиенттер:» и «Дайындау:»', en: 'For a nicely formatted recipe page, use this structure: lists after the words "Ингредиенттер:" and "Дайындау:"' },
    'field.cookingVideo': { kk: 'Дайындау видеосы (міндетті емес)', ru: 'Видео приготовления (необязательно)', en: 'Cooking video (optional)' },
    'hint.videoFormat': { kk: 'Видеоны жүктегеннен кейін оны қадамдарға қолмен бөлуге болады', ru: 'После загрузки видео его можно вручную разделить по шагам', en: 'After uploading, you can manually split the video into steps' },
    'btn.chooseVideo': { kk: 'Видео таңдау', ru: 'Выбрать видео', en: 'Choose video' },
    'field.videoChapters': { kk: 'Видеоны қадамдарға бөлу', ru: 'Разбивка видео по шагам', en: 'Split video into steps' },
    'hint.videoChapters': { kk: 'Видеоны қараңыз, керек сәтте тоқтатып, әр қадамның "Осы сәт" батырмасын басыңыз', ru: 'Смотрите видео, останавливайте в нужный момент и нажимайте «Этот момент» для каждого шага', en: 'Watch the video, pause at the right moment, and press "This moment" for each step' },
    'btn.captureMoment': { kk: 'Осы сәт', ru: 'Этот момент', en: 'This moment' },
    'label.step': { kk: 'Қадам', ru: 'Шаг', en: 'Step' },

    'subtitle.loginHint': { kk: 'Жалғастыру үшін аккаунтқа кіріңіз', ru: 'Войдите в аккаунт, чтобы продолжить', en: 'Log in to continue' },
    'subtitle.addRecipeHint': { kk: 'Рецепт тек admin тексеріп, бекіткеннен кейін жалпы тізімде жарияланады.', ru: 'Рецепт появится в общем списке только после проверки администратором.', en: 'Your recipe appears in the list only after admin approval.' },
    'subtitle.mineOnly': { kk: 'Жаңа рецепт admin тексергеннен кейін осы тізімде көрінеді.', ru: 'Новый рецепт появится здесь после проверки администратором.', en: 'A new recipe appears here after admin review.' },
    'subtitle.supportHint': { kk: 'Жиі қойылатын сұрақтар немесе төмендегі форма арқылы бізге хабарласыңыз.', ru: 'Частые вопросы или свяжитесь с нами через форму ниже.', en: 'Frequently asked questions, or contact us via the form below.' },

    // page headings
    'heading.recipes': { kk: 'Рецепттер', ru: 'Рецепты', en: 'Recipes' },
    'home.greetingTitle': { kk: 'Бүгін не пісіреміз?', ru: 'Что приготовим сегодня?', en: 'What are we cooking today?' },
    'home.greetingHi': { kk: 'Сәлем, {name}!', ru: 'Привет, {name}!', en: 'Hi, {name}!' },
    'home.greetingHiGuest': { kk: 'Сәлем!', ru: 'Привет!', en: 'Hi there!' },
    'home.searchPlaceholder': { kk: 'Рецепт іздеу...', ru: 'Поиск рецепта...', en: 'Search recipe...' },
    'home.categoryAll': { kk: 'Барлығы', ru: 'Все', en: 'All' },
    'season.hero.winter.title': { kk: 'Қыстың дәмін сезін', ru: 'Почувствуй вкус зимы', en: 'Taste the winter' },
    'season.hero.winter.subtitle': { kk: 'Жылы тағамдар мен жайлы кештерге арналған рецепттер.', ru: 'Рецепты для тёплых блюд и уютных вечеров.', en: 'Recipes for warm dishes and cozy evenings.' },
    'season.hero.spring.title': { kk: 'Көктемгі дастарқаныңды жаңарт', ru: 'Обнови свой весенний стол', en: 'Refresh your spring table' },
    'season.hero.spring.subtitle': { kk: 'Жаңа маусымға жеңіл әрі дәмді идеялар.', ru: 'Лёгкие и вкусные идеи для нового сезона.', en: 'Light, tasty ideas for the new season.' },
    'season.hero.summer.title': { kk: 'Жайлаудай жарқын дәмдер', ru: 'Яркие вкусы как на джайляу', en: 'Flavors as bright as the summer steppe' },
    'season.hero.summer.subtitle': { kk: 'Салқын сусындар мен жазғы дастарқанға шабыт.', ru: 'Вдохновение для прохладных напитков и летнего стола.', en: 'Inspiration for cool drinks and a summer table.' },
    'season.hero.autumn.title': { kk: 'Алтын күздің дәмі', ru: 'Вкус золотой осени', en: 'The taste of golden autumn' },
    'season.hero.autumn.subtitle': { kk: 'Жылы, тойымды және үйдегідей жайлы тағамдар.', ru: 'Тёплые, сытные и по-домашнему уютные блюда.', en: 'Warm, hearty, home-style comfort food.' },
    'heading.myRecipes': { kk: 'Менің рецепттерім', ru: 'Мои рецепты', en: 'My recipes' },
    'heading.search': { kk: 'Рецепт іздеу', ru: 'Поиск рецептов', en: 'Search recipes' },
    'heading.favorites': { kk: 'Таңдаулылар', ru: 'Избранное', en: 'Favorites' },
    'heading.login': { kk: 'Қош келдіңіз', ru: 'Добро пожаловать', en: 'Welcome' },
    'heading.register': { kk: 'Тіркелу', ru: 'Регистрация', en: 'Sign up' },
    'heading.addRecipe': { kk: 'Жаңа рецепт', ru: 'Новый рецепт', en: 'New recipe' },
    'heading.shoppingList': { kk: '🛒 Сатып алу тізімі', ru: '🛒 Список покупок', en: '🛒 Shopping list' },
    'heading.mealPlanner': { kk: '📅 Апта мәзірі', ru: '📅 Меню на неделю', en: '📅 Meal planner' },
    'heading.topRecipes': { kk: '🏆 Топ рецепттер', ru: '🏆 Топ рецептов', en: '🏆 Top recipes' },
    'heading.admin': { kk: '🛡️ Әкімшілік панелі', ru: '🛡️ Панель администратора', en: '🛡️ Admin panel' },
    'heading.support': { kk: '❓ Қолдау қызметі', ru: '❓ Служба поддержки', en: '❓ Support' },
    'heading.editProfile': { kk: 'Профильді өңдеу', ru: 'Редактировать профиль', en: 'Edit profile' },
    'heading.forgotPassword': { kk: 'Құпиясөзді қалпына келтіру', ru: 'Восстановление пароля', en: 'Password recovery' },
    'heading.offline': { kk: 'Интернет байланысы жоқ', ru: 'Нет подключения к интернету', en: 'No internet connection' },
    'label.authorSuffix': { kk: ' · Автор: ', ru: ' · Автор: ', en: ' · Author: ' },
    'label.time': { kk: 'Уақыт', ru: 'Время', en: 'Time' },
    'label.category': { kk: 'Санат', ru: 'Категория', en: 'Category' },
    'label.ratingsCount': { kk: 'баға', ru: 'оценок', en: 'ratings' },
    'label.authorPrefix': { kk: 'Автор: ', ru: 'Автор: ', en: 'Author: ' },
    'btn.removeFavorite': { kk: '♥ Алу', ru: '♥ Убрать', en: '♥ Remove' },
    'favorite.toggleTitle': { kk: 'Таңдаулыларға қосу/алу', ru: 'Добавить/убрать из избранного', en: 'Add/remove from favorites' },
    'comment.placeholder': { kk: 'Пікіріңізді жазыңыз...', ru: 'Напишите ваш отзыв...', en: 'Write your comment...' },
    'comment.ariaLabel': { kk: 'Пікір мәтіні', ru: 'Текст отзыва', en: 'Comment text' },
    'toast.commentAdded': { kk: 'Пікір қосылды', ru: 'Отзыв добавлен', en: 'Comment added' },
    'toast.profanityTitle': { kk: 'Пікір жойылды', ru: 'Отзыв удалён', en: 'Comment removed' },
    'toast.profanityWarningBody': {
      kk: 'Пікіріңізде орынсыз сөздер табылды. Ескерту: {warnings}/{limit}. Шектен асса, аккаунт автоматты түрде бұғатталады.',
      ru: 'В отзыве обнаружены недопустимые слова. Предупреждение: {warnings}/{limit}. При превышении лимита аккаунт будет заблокирован автоматически.',
      en: 'Inappropriate language was detected in your comment. Warning: {warnings}/{limit}. Exceeding the limit will automatically ban your account.',
    },
    'toast.profanityBannedTitle': { kk: 'Аккаунт бұғатталды', ru: 'Аккаунт заблокирован', en: 'Account banned' },
    'toast.profanityBannedBody': {
      kk: 'Қайталанған орынсыз сөздерге байланысты аккаунтыңыз автоматты түрде бұғатталды.',
      ru: 'Ваш аккаунт автоматически заблокирован за повторное использование недопустимых слов.',
      en: 'Your account has been automatically banned for repeated use of inappropriate language.',
    },
    'comment.loginPrompt': { kk: 'Пікір қалдыру және баға қою үшін ', ru: 'Чтобы оставить отзыв и оценку, ', en: 'To leave a comment and rating, ' },
    'recipe.pendingTag': { kk: 'ТЕКСЕРУДЕ', ru: 'НА ПРОВЕРКЕ', en: 'PENDING' },
    'recipe.pendingNotice': { kk: ' Бұл рецепт admin бекіткеннен кейін жалпыға көрінеді.', ru: ' Этот рецепт станет виден всем после одобрения администратором.', en: ' This recipe will be visible to everyone after admin approval.' },
    'recipe.pendingForbidden': { kk: 'Бұл рецепт әлі admin тексеруінде', ru: 'Этот рецепт ещё на проверке у администратора', en: 'This recipe is still awaiting admin review' },
    'recipe.notFound': { kk: 'Рецепт табылмады', ru: 'Рецепт не найден', en: 'Recipe not found' },

    'error.enterName': { kk: 'Атыңызды енгізіңіз', ru: 'Введите имя', en: 'Enter your name' },
    'error.validEmail': { kk: 'Дұрыс email енгізіңіз', ru: 'Введите корректный email', en: 'Enter a valid email' },
    'error.passwordTooShort': { kk: 'Құпиясөз кемінде 6 таңбадан тұруы керек', ru: 'Пароль должен содержать не менее 6 символов', en: 'Password must be at least 6 characters' },
    'error.emailTaken': { kk: 'Бұл email-мен пайдаланушы бұрын тіркелген', ru: 'Пользователь с таким email уже зарегистрирован', en: 'A user with this email is already registered' },
    'error.enterEmailPassword': { kk: 'Email мен құпиясөзді енгізіңіз', ru: 'Введите email и пароль', en: 'Enter email and password' },
    'error.accountNotFound': { kk: 'Бұл email-мен аккаунт табылмады. Тіркеліңіз.', ru: 'Аккаунт с таким email не найден. Зарегистрируйтесь.', en: 'No account found with this email. Please sign up.' },
    'error.wrongPassword': { kk: 'Құпиясөз қате', ru: 'Неверный пароль', en: 'Incorrect password' },
    'error.accountBanned': { kk: 'Аккаунтыңыз әкімші тарапынан бұғатталған (бан). Қолдау қызметіне хабарласыңыз.', ru: 'Ваш аккаунт заблокирован администратором. Обратитесь в службу поддержки.', en: 'Your account has been banned by an admin. Please contact support.' },
    'error.enterCurrentPassword': { kk: 'Ағымдағы құпиясөзді енгізіңіз', ru: 'Введите текущий пароль', en: 'Enter your current password' },
    'error.wrongCurrentPassword': { kk: 'Ағымдағы құпиясөз қате', ru: 'Текущий пароль неверен', en: 'Current password is incorrect' },
    'error.passwordsMismatch': { kk: 'Құпиясөздер сәйкес келмейді', ru: 'Пароли не совпадают', en: 'Passwords do not match' },

    'heading.security': { kk: '🔒 Қауіпсіздік', ru: '🔒 Безопасность', en: '🔒 Security' },
    'security.passwordSectionTitle': { kk: 'Құпиясөзді өзгерту', ru: 'Изменить пароль', en: 'Change password' },
    'security.statusSectionTitle': { kk: 'Аккаунт мәртебесі', ru: 'Статус аккаунта', en: 'Account status' },
    'security.dangerZoneTitle': { kk: 'Қауіпті аймақ', ru: 'Опасная зона', en: 'Danger zone' },
    'security.dangerZoneHint': { kk: 'Аккаунтты жою қайтарылмайды: барлық рецепт, пікір және таңдаулыларыңыз жойылады.', ru: 'Удаление аккаунта необратимо: все ваши рецепты, отзывы и избранное будут удалены.', en: 'Deleting your account is irreversible: all your recipes, comments and favorites will be removed.' },
    'security.warningsLabel': { kk: 'Модерация ескертулері: {count}/{limit}', ru: 'Предупреждения модерации: {count}/{limit}', en: 'Moderation warnings: {count}/{limit}' },
    'security.noWarnings': { kk: 'Модерация ескертулері жоқ ✓', ru: 'Предупреждений модерации нет ✓', en: 'No moderation warnings ✓' },
    'security.warningsHint': { kk: 'Пікірлердегі орынсыз сөздер үшін автоматты түрде беріледі. Шекке жеткенде аккаунт бұғатталады.', ru: 'Выдаются автоматически за недопустимые слова в отзывах. При достижении лимита аккаунт блокируется.', en: 'Given automatically for inappropriate language in comments. Reaching the limit bans the account.' },
    'field.currentPassword': { kk: 'Ағымдағы құпиясөз', ru: 'Текущий пароль', en: 'Current password' },
    'field.newPassword': { kk: 'Жаңа құпиясөз', ru: 'Новый пароль', en: 'New password' },
    'field.confirmNewPassword': { kk: 'Жаңа құпиясөзді қайталаңыз', ru: 'Повторите новый пароль', en: 'Confirm new password' },
    'btn.changePassword': { kk: 'Құпиясөзді өзгерту', ru: 'Изменить пароль', en: 'Change password' },
    'btn.deleteAccount': { kk: 'Аккаунтты жою', ru: 'Удалить аккаунт', en: 'Delete account' },
    'modal.deleteOwnAccountTitle': { kk: 'Аккаунтты жою', ru: 'Удаление аккаунта', en: 'Delete account' },
    'modal.deleteOwnAccountBody': { kk: 'Аккаунтыңызды толықтай өшіруге сенімдісіз бе? Барлық деректеріңіз жойылады. Бұл әрекетті қайтару мүмкін емес.', ru: 'Вы уверены, что хотите полностью удалить свой аккаунт? Все ваши данные будут удалены. Это действие необратимо.', en: 'Are you sure you want to permanently delete your account? All your data will be removed. This cannot be undone.' },
    'toast.passwordChanged': { kk: 'Құпиясөз сәтті өзгертілді!', ru: 'Пароль успешно изменён!', en: 'Password changed successfully!' },
    'toast.ownAccountDeleted': { kk: 'Аккаунт жойылды', ru: 'Аккаунт удалён', en: 'Account deleted' },
    'loading.login': { kk: 'Кіру…', ru: 'Вход…', en: 'Logging in…' },
    'loading.register': { kk: 'Құрылуда…', ru: 'Создание…', en: 'Creating…' },
    'toast.accountBannedTitle': { kk: 'Аккаунт бұғатталған', ru: 'Аккаунт заблокирован', en: 'Account banned' },
    'toast.loginFailed': { kk: 'Кіру сәтсіз аяқталды', ru: 'Не удалось войти', en: 'Login failed' },
    'toast.welcomeBack': { kk: 'Қайта қош келдіңіз!', ru: 'С возвращением!', en: 'Welcome back!' },
    'toast.passwordTooShortTitle': { kk: 'Құпиясөз тым қысқа', ru: 'Пароль слишком короткий', en: 'Password is too short' },
    'toast.registerFailed': { kk: 'Тіркелу сәтсіз аяқталды', ru: 'Не удалось зарегистрироваться', en: 'Sign-up failed' },
    'toast.welcomeNew': { kk: 'Қош келдіңіз, {name}!', ru: 'Добро пожаловать, {name}!', en: 'Welcome, {name}!' },
    'toast.accountCreated': { kk: 'Аккаунт сәтті құрылды.', ru: 'Аккаунт успешно создан.', en: 'Account created successfully.' },
    'modal.cancelTitle': { kk: 'Бас тарту', ru: 'Отмена', en: 'Cancel' },
    'modal.cancelBody': { kk: 'Жазылған мәліметтер сақталмайды. Шынымен бас тартасыз ба?', ru: 'Введённые данные не сохранятся. Вы уверены, что хотите отменить?', en: 'Entered data will not be saved. Are you sure you want to cancel?' },
    'loading.submitting': { kk: 'Жіберілуде…', ru: 'Отправка…', en: 'Submitting…' },
    'toast.genericErrorTitle': { kk: 'Қате шықты', ru: 'Произошла ошибка', en: 'An error occurred' },
    'toast.recipeAddedTitle': { kk: 'Рецепт сәтті қосылды!', ru: 'Рецепт успешно добавлен!', en: 'Recipe added successfully!' },
    'toast.recipeAddedBody': { kk: 'Admin тексергеннен кейін көрінеді.', ru: 'Появится после проверки администратором.', en: 'It will appear after admin review.' },
    'modal.defaultTitle': { kk: 'Растаймысыз ба?', ru: 'Вы уверены?', en: 'Are you sure?' },
    'btn.yes': { kk: 'Иә', ru: 'Да', en: 'Yes' },
    'loading.default': { kk: 'Жүктелуде…', ru: 'Загрузка…', en: 'Loading…' },
    'toast.demoUnavailableBody': { kk: 'Бұл мүмкіндік толық нұсқада қосылады.', ru: 'Эта функция будет доступна в полной версии.', en: 'This feature will be available in the full version.' },
    'toast.demoUnavailableSuffix': { kk: ' — демо-нұсқада қолжетімсіз', ru: ' — недоступно в демо-версии', en: ' — not available in the demo version' },
    'heading.notifications': { kk: 'Хабарламалар', ru: 'Уведомления', en: 'Notifications' },
    'heading.author': { kk: 'Автор', ru: 'Автор', en: 'Author' },
    'heading.styleGuide': { kk: 'UI Kit — «Вкусно» дизайн жүйесі', ru: 'UI Kit — дизайн-система «Вкусно»', en: 'UI Kit — Vkusno design system' },

    // empty states
    'empty.recipes': { kk: 'Әзірге рецепт жоқ. Бірінші болып қосыңыз!', ru: 'Пока нет рецептов. Добавьте первым!', en: 'No recipes yet. Be the first to add one!' },
    'empty.myRecipes': { kk: 'Сіз әлі рецепт қоспадыңыз', ru: 'Вы ещё не добавили рецепт', en: "You haven't added a recipe yet" },
    'empty.favorites': { kk: 'Таңдаулылар әлі бос. Рецепт бетінде ♡ басып қосыңыз.', ru: 'Избранное пока пусто. Нажмите ♡ на странице рецепта.', en: 'Favorites is empty. Tap ♡ on a recipe page to add one.' },
    'empty.search': { kk: 'Ештеңе табылмады. Басқа сөз, ингредиент немесе санатты қолданып көріңіз.', ru: 'Ничего не найдено. Попробуйте другое слово, ингредиент или категорию.', en: 'Nothing found. Try another word, ingredient or category.' },
    'btn.clearFilters': { kk: 'Сүзгілерді тазарту', ru: 'Сбросить фильтры', en: 'Clear filters' },
    'empty.notifications': { kk: 'Хабарламалар жоқ', ru: 'Уведомлений нет', en: 'No notifications' },
    'empty.topRecipes': { kk: 'Әзірге бағаланған рецепт жоқ.', ru: 'Пока нет оценённых рецептов.', en: 'No rated recipes yet.' },
    'empty.shoppingList': { kk: 'Тізім бос. Рецепт бетінен "🛒 Сатып алу тізіміне қосу" батырмасын басыңыз.', ru: 'Список пуст. Нажмите «🛒 Добавить в список покупок» на странице рецепта.', en: 'The list is empty. Tap "🛒 Add to shopping list" on a recipe page.' },
    'empty.comments': { kk: 'Пікірлер әлі жоқ', ru: 'Отзывов пока нет', en: 'No comments yet' },
    'empty.pending': { kk: 'Тексеруді күткен рецепт жоқ', ru: 'Нет рецептов, ожидающих проверки', en: 'No recipes awaiting review' },
    'empty.approvedRecipes': { kk: 'Бекітілген рецепттер әлі жоқ', ru: 'Пока нет одобренных рецептов', en: 'No approved recipes yet' },
    'empty.authorRecipes': { kk: 'Бұл авторда әлі жарияланған рецепт жоқ.', ru: 'У этого автора пока нет опубликованных рецептов.', en: 'This author has no published recipes yet.' },
    'author.notFound': { kk: 'Пайдаланушы табылмады', ru: 'Пользователь не найден', en: 'User not found' },
    'author.publishedCount': { kk: '{count} жарияланған рецепт', ru: 'Опубликовано рецептов: {count}', en: '{count} published recipes' },

    'support.faqHeading': { kk: 'Жиі қойылатын сұрақтар', ru: 'Часто задаваемые вопросы', en: 'Frequently asked questions' },
    'support.contactHeading': { kk: 'Хабарласу', ru: 'Связаться с нами', en: 'Contact us' },
    'field.yourName': { kk: 'Атыңыз', ru: 'Ваше имя', en: 'Your name' },
    'field.category': { kk: 'Санат', ru: 'Категория', en: 'Category' },
    'field.message': { kk: 'Хабарлама', ru: 'Сообщение', en: 'Message' },
    'support.sentTitle': { kk: 'Өтінішіңіз қабылданды!', ru: 'Ваше обращение принято!', en: 'Your request has been received!' },
    'support.sentBody': { kk: 'Қолдау қызметі жақын арада хабарласады.', ru: 'Служба поддержки свяжется с вами в ближайшее время.', en: 'Our support team will contact you soon.' },
    'support.sentBtn': { kk: 'Жіберілді ✓', ru: 'Отправлено ✓', en: 'Sent ✓' },
    'support.notSent': { kk: 'Жіберілмеді', ru: 'Не отправлено', en: 'Not sent' },
    'faq.q1': { kk: 'Құпиясөзімді ұмыттым, не істеймін?', ru: 'Я забыл пароль, что делать?', en: 'I forgot my password, what should I do?' },
    'faq.a1': { kk: 'Кіру бетіндегі "Құпиясөзді ұмыттыңыз ба?" сілтемесін басып, жаңа құпиясөз орнатыңыз.', ru: 'Нажмите ссылку «Забыли пароль?» на странице входа и установите новый пароль.', en: 'Click "Forgot your password?" on the login page and set a new one.' },
    'faq.q2': { kk: 'Рецептім неге жалпы тізімде көрінбейді?', ru: 'Почему мой рецепт не отображается в общем списке?', en: "Why isn't my recipe showing in the list?" },
    'faq.a2': { kk: 'Жаңа рецепт admin тексеруінен өткеннен кейін ғана жалпы тізімде көрінеді. Тексеру барысында тек сізге ғана "ТЕКСЕРУДЕ" белгісімен көрінеді.', ru: 'Новый рецепт появится в общем списке только после проверки администратором. Во время проверки он виден только вам с пометкой «НА ПРОВЕРКЕ».', en: 'A new recipe appears in the list only after admin review. While pending, only you can see it, marked "PENDING".' },
    'faq.q3': { kk: 'Аккаунтым бұғатталды (бан), не істеймін?', ru: 'Мой аккаунт заблокирован (бан), что делать?', en: 'My account is banned, what should I do?' },
    'faq.a3': { kk: 'Төмендегі форма арқылы "Аккаунт / бан" санатын таңдап, бізге хабарласыңыз.', ru: 'Свяжитесь с нами через форму ниже, выбрав категорию «Аккаунт / бан».', en: 'Contact us via the form below, selecting the "Account / ban" category.' },
    'faq.q4': { kk: 'Ингредиенттерді қалай сатып алу тізіміне қосамын?', ru: 'Как добавить ингредиенты в список покупок?', en: 'How do I add ingredients to the shopping list?' },
    'faq.a4': { kk: 'Рецепт бетінен "🛒 Сатып алу тізіміне қосу" батырмасын басыңыз немесе Апта мәзірінен бүкіл апталық тізімді бір батырмамен қосыңыз.', ru: 'Нажмите «🛒 Добавить в список покупок» на странице рецепта, или добавьте весь недельный список одной кнопкой из Меню на неделю.', en: 'Tap "🛒 Add to shopping list" on a recipe page, or add the whole week’s list with one button from the Meal planner.' },
    'empty.supportTickets': { kk: 'Қолдау өтінімдері жоқ', ru: 'Обращений в поддержку нет', en: 'No support tickets' },

    // premium
    'premium.badge': { kk: '⭐ Premium', ru: '⭐ Premium', en: '⭐ Premium' },
    'premium.title': { kk: 'Vkusno Premium', ru: 'Vkusno Premium', en: 'Vkusno Premium' },
    'premium.desc': { kk: 'Маусымдық тақырыпты қолмен таңдау мүмкіндігін ашыңыз — автоматты түрде күтпей-ақ, қалаған маусымды өзіңіз қойыңыз.', ru: 'Откройте ручной выбор сезонной темы — не дожидаясь автосмены, выбирайте сезон сами.', en: 'Unlock manual season-theme switching — pick any season yourself instead of waiting for it to change automatically.' },
    'premium.price': { kk: '$2.99 / ай (test mode — ақша ауыспайды)', ru: '$2.99 / мес (test mode — деньги не списываются)', en: '$2.99 / month (test mode — no real charge)' },
    'premium.cta': { kk: 'Stripe арқылы жаңарту', ru: 'Оформить через Stripe', en: 'Upgrade via Stripe' },
    'premium.notConfigured': { kk: 'Stripe төлем сілтемесі әлі қосылмаған (әзірлеуші үшін ескерту)', ru: 'Ссылка на оплату Stripe ещё не настроена (сообщение для разработчика)', en: 'Stripe payment link is not configured yet (developer notice)' },
    'premium.active': { kk: 'Premium белсенді', ru: 'Premium активен', en: 'Premium active' },
    'premium.seasonOverrideLabel': { kk: 'Тақырып (маусым)', ru: 'Тема (сезон)', en: 'Theme (season)' },
    'premium.seasonAuto': { kk: '🔄 Автоматты (ай бойынша)', ru: '🔄 Автоматически (по месяцу)', en: '🔄 Automatic (by month)' },
    'premium.activatedToast': { kk: 'Premium белсендірілді! Рахмет 🎉', ru: 'Premium активирован! Спасибо 🎉', en: 'Premium activated! Thank you 🎉' },
    'premium.videoLocked': { kk: 'Видео жүктеу — Premium мүмкіндігі', ru: 'Загрузка видео — функция Premium', en: 'Video upload is a Premium feature' },
    'premium.disclaimer': { kk: '⚠️ Бұл сайтта бэкенд жоқ болғандықтан, төлем расталуы тек браузер жағында тексеріледі — нағыз өнімде бұл серверде Stripe webhook арқылы расталуы керек еді.', ru: '⚠️ Так как у сайта нет бэкенда, подтверждение оплаты проверяется только на стороне браузера — в реальном продукте это должно подтверждаться на сервере через Stripe webhook.', en: '⚠️ Since this site has no backend, payment confirmation is only checked client-side — in a real product this would need server-side verification via a Stripe webhook.' },

    // menu
    'menu.language': { kk: 'Тіл', ru: 'Язык', en: 'Language' },
    'menu.security': { kk: 'Қауіпсіздік', ru: 'Безопасность', en: 'Security' },
    'menu.help': { kk: 'Көмек / Қолдау қызметі', ru: 'Помощь / Поддержка', en: 'Help / Support' },
    'menu.notifications': { kk: 'Хабарламалар', ru: 'Уведомления', en: 'Notifications' },
    'menu.push': { kk: 'Push-хабарландыру', ru: 'Push-уведомления', en: 'Push notifications' },
    'push.granted': { kk: 'Push-хабарландыру қосылды', ru: 'Push-уведомления включены', en: 'Push notifications enabled' },
    'push.denied': { kk: 'Рұқсат берілмеді. Браузер баптауынан өзгертіңіз.', ru: 'Доступ запрещён. Измените в настройках браузера.', en: 'Permission denied. Change it in browser settings.' },
    'push.unsupported': { kk: 'Бұл браузер push-хабарландыруды қолдамайды', ru: 'Браузер не поддерживает push-уведомления', en: 'This browser does not support push notifications' },
    'push.alreadyOn': { kk: 'Push-хабарландыру қосулы ✓', ru: 'Push-уведомления уже включены ✓', en: 'Push notifications already on ✓' },
    'menu.topRecipes': { kk: 'Топ рецепттер', ru: 'Топ рецептов', en: 'Top recipes' },

    // language picker itself
    'lang.pickTitle': { kk: 'Тілді таңдаңыз', ru: 'Выберите язык', en: 'Choose a language' },
    'lang.kk': { kk: 'Қазақша', ru: 'Қазақша', en: 'Қазақша' },
    'lang.ru': { kk: 'Орысша', ru: 'Русский', en: 'Русский' },
    'lang.en': { kk: 'Ағылшынша', ru: 'English', en: 'English' },
    'lang.changed': { kk: 'Тіл өзгертілді', ru: 'Язык изменён', en: 'Language changed' },

    // recipe detail sections
    'section.ingredients': { kk: 'Ингредиенттер', ru: 'Ингредиенты', en: 'Ingredients' },
    'section.steps': { kk: 'Қадамдар', ru: 'Шаги', en: 'Steps' },
    'section.comments': { kk: 'Пікірлер', ru: 'Отзывы', en: 'Comments' },

    // stars
    'stars.noRatings': { kk: 'Бағалар жоқ', ru: 'Оценок нет', en: 'No ratings' },
    'cooking.videoCaption': { kk: 'Видео YouTube-те жаңа қойындыда ашылады', ru: 'Видео откроется на YouTube в новой вкладке', en: 'Video opens on YouTube in a new tab' },
    'cooking.videoCardTitle': { kk: 'Дайындау видеосын қарау', ru: 'Смотреть видео приготовления', en: 'Watch the cooking video' },
    'cooking.videoLoading': { kk: 'Видео жүктелуде…', ru: 'Видео загружается…', en: 'Loading video…' },
    'cooking.videoRange': { kk: 'Осы қадамның видео бөлігі: {start}–{end}', ru: 'Видеофрагмент этого шага: {start}–{end}', en: 'Video segment for this step: {start}–{end}' },
    'cooking.stepTitle': { kk: 'Қадам {current}/{total}', ru: 'Шаг {current}/{total}', en: 'Step {current}/{total}' },
    'cooking.stepLabel': { kk: 'Қадам {current}', ru: 'Шаг {current}', en: 'Step {current}' },
    'btn.prevStep': { kk: '‹ Алдыңғы', ru: '‹ Назад', en: '‹ Previous' },
    'btn.nextStep': { kk: 'Келесі ›', ru: 'Далее ›', en: 'Next ›' },
    'btn.stepDone': { kk: 'Дайын!', ru: 'Готово!', en: 'Done!' },
    'cooking.resultTitle': { kk: 'Нәтиже', ru: 'Результат', en: 'Result' },
    'cooking.dishReady': { kk: 'Тағам дайын!', ru: 'Блюдо готово!', en: 'Dish is ready!' },
    'placeholder.reviewText': { kk: 'Пікіріңізді жазыңыз... (міндетті емес)', ru: 'Напишите отзыв... (необязательно)', en: 'Write your review... (optional)' },
    'aria.reviewText': { kk: 'Пікір мәтіні', ru: 'Текст отзыва', en: 'Review text' },
    'btn.submitReview': { kk: 'Пікірді жіберу', ru: 'Отправить отзыв', en: 'Submit review' },
    'link.loginForRating': { kk: 'Рейтинг пен пікір қалдыру үшін ', ru: 'Чтобы оставить оценку и отзыв, ', en: 'To rate and review, ' },
    'link.loginAction': { kk: 'Кіріңіз', ru: 'войдите', en: 'log in' },
    'btn.backToRecipe': { kk: '← Рецепт бетіне оралу', ru: '← Назад к рецепту', en: '← Back to recipe' },

    // admin
    'admin.tab.pending': { kk: 'Тексеруде', ru: 'На проверке', en: 'Pending' },
    'admin.tab.recipes': { kk: 'Рецепттер', ru: 'Рецепты', en: 'Recipes' },
    'admin.tab.comments': { kk: 'Пікірлер', ru: 'Отзывы', en: 'Comments' },
    'admin.tab.users': { kk: 'Пайдаланушылар', ru: 'Пользователи', en: 'Users' },
    'admin.tab.message': { kk: 'Хабарлама', ru: 'Сообщение', en: 'Message' },
    'admin.tab.support': { kk: 'Қолдау', ru: 'Поддержка', en: 'Support' },
    'admin.sub.pending': { kk: 'Пайдаланушылар қосқан, әлі бекітілмеген рецепттер.', ru: 'Рецепты пользователей, ещё не прошедшие проверку.', en: 'User-submitted recipes awaiting review.' },
    'admin.sub.recipes': { kk: 'Барлық бекітілген рецепттер.', ru: 'Все одобренные рецепты.', en: 'All approved recipes.' },
    'admin.sub.comments': { kk: 'Барлық пікірлер: бұғаттау немесе жою.', ru: 'Все отзывы: блокировка или удаление.', en: 'All comments: block or delete.' },
    'admin.sub.users': { kk: 'Рөл беру/алу, бан салу, аккаунтты жою.', ru: 'Выдача/снятие роли, бан, удаление аккаунта.', en: 'Grant/revoke roles, ban, delete accounts.' },
    'admin.sub.message': { kk: 'Таңдалған пайдаланушыға жеке хабарлама жіберу.', ru: 'Отправить личное сообщение выбранному пользователю.', en: 'Send a direct message to a chosen user.' },
    'admin.sub.support': { kk: 'Пайдаланушылардан келген қолдау өтінімдері.', ru: 'Обращения пользователей в поддержку.', en: 'Support tickets from users.' },
    'admin.uikit': { kk: '🎨 UI Kit (дизайн жүйесі)', ru: '🎨 UI Kit (дизайн-система)', en: '🎨 UI Kit (design system)' },
    'admin.btn.makeAdmin': { kk: 'Admin ету', ru: 'Сделать админом', en: 'Make admin' },
    'admin.btn.removeAdmin': { kk: 'Admin-нан алу', ru: 'Снять админа', en: 'Remove admin' },
    'admin.btn.banUser': { kk: 'Бан салу', ru: 'Забанить', en: 'Ban' },
    'admin.btn.unban': { kk: 'Банды алу', ru: 'Снять бан', en: 'Unban' },
    'admin.label.you': { kk: 'СІЗ', ru: 'ВЫ', en: 'YOU' },
    'admin.label.banned': { kk: 'БАН', ru: 'БАН', en: 'BANNED' },
    'admin.label.blocked': { kk: 'БҰҒАТТАЛҒАН', ru: 'ЗАБЛОКИРОВАНО', en: 'BLOCKED' },
    'admin.label.resolved': { kk: 'ШЕШІЛДІ', ru: 'РЕШЕНО', en: 'RESOLVED' },
    'admin.label.warningsTitle': { kk: 'Автоматты филтр ескертулері (боқтық сөз)', ru: 'Предупреждения автофильтра (нецензурная лексика)', en: 'Automatic filter warnings (profanity)' },
    'admin.label.recipePrefix': { kk: 'Рецепт: ', ru: 'Рецепт: ', en: 'Recipe: ' },
    'admin.label.deletedRecipe': { kk: '(жойылған)', ru: '(удалён)', en: '(deleted)' },
    'admin.modal.banTitle': { kk: 'Пайдаланушыны банға салу', ru: 'Заблокировать пользователя', en: 'Ban user' },
    'admin.modal.banBody': { kk: ' бан салынсын ба?', ru: ' будет заблокирован?', en: ' will be banned?' },
    'admin.modal.deleteAccTitle': { kk: 'Аккаунтты жою', ru: 'Удалить аккаунт', en: 'Delete account' },
    'admin.modal.deleteAccBody': { kk: ' аккаунтын толықтай өшіруге сенімдісіз бе? Бұл әрекетті қайтару мүмкін емес.', ru: ' — вы уверены, что хотите полностью удалить этот аккаунт? Это действие необратимо.', en: ' — are you sure you want to permanently delete this account? This cannot be undone.' },
    'admin.modal.rejectTitle': { kk: 'Рецептті қабылдамау', ru: 'Отклонить рецепт', en: 'Reject recipe' },
    'admin.modal.rejectBody1': { kk: '«', ru: '«', en: '"' },
    'admin.modal.rejectBody2': { kk: '» рецептін қабылдамай, жоюға сенімдісіз бе?', ru: '» — отклонить и удалить этот рецепт?', en: '" — reject and delete this recipe?' },
    'admin.modal.deleteRecipeTitle': { kk: 'Рецептті жою', ru: 'Удалить рецепт', en: 'Delete recipe' },
    'admin.modal.deleteRecipeBody2': { kk: '» рецептін өшіруге сенімдісіз бе? Бұл әрекетті қайтару мүмкін емес.', ru: '» — вы уверены, что хотите удалить этот рецепт? Это действие необратимо.', en: '" — are you sure you want to delete this recipe? This cannot be undone.' },
    'admin.modal.deleteCommentTitle': { kk: 'Пікірді жою', ru: 'Удалить отзыв', en: 'Delete comment' },
    'admin.modal.deleteCommentBody': { kk: 'Бұл пікірді өшіруге сенімдісіз бе? Бұл әрекетті қайтару мүмкін емес.', ru: 'Удалить этот отзыв? Это действие необратимо.', en: 'Delete this comment? This cannot be undone.' },
    'admin.toast.banRemoved': { kk: 'Бан алынды', ru: 'Бан снят', en: 'Ban removed' },
    'admin.toast.userBanned': { kk: 'Пайдаланушы банға салынды', ru: 'Пользователь заблокирован', en: 'User banned' },
    'admin.toast.accountDeleted': { kk: 'Аккаунт жойылды', ru: 'Аккаунт удалён', en: 'Account deleted' },
    'admin.toast.recipeApprovedSuffix': { kk: '» бекітілді', ru: '» одобрен', en: '" approved' },
    'admin.toast.recipeRejected': { kk: 'Рецепт қабылданбады', ru: 'Рецепт отклонён', en: 'Recipe rejected' },
    'admin.toast.recipeDeleted': { kk: 'Рецепт жойылды', ru: 'Рецепт удалён', en: 'Recipe deleted' },
    'admin.toast.commentDeleted': { kk: 'Пікір жойылды', ru: 'Отзыв удалён', en: 'Comment deleted' },
    'admin.toast.messageSent': { kk: 'Хабарлама жіберілді', ru: 'Сообщение отправлено', en: 'Message sent' },
    'admin.toast.messageFailed': { kk: 'Жіберілмеді', ru: 'Не отправлено', en: 'Not sent' },
    'admin.toast.ticketResolved': { kk: 'Өтінім шешілді деп белгіленді', ru: 'Обращение отмечено как решённое', en: 'Ticket marked as resolved' },
    'admin.btn.resolveTicket': { kk: 'Шешілді деп белгілеу', ru: 'Отметить как решённое', en: 'Mark as resolved' },

    // meal planner days
    'day.mon': { kk: 'Дүйсенбі', ru: 'Понедельник', en: 'Monday' },
    'day.tue': { kk: 'Сейсенбі', ru: 'Вторник', en: 'Tuesday' },
    'day.wed': { kk: 'Сәрсенбі', ru: 'Среда', en: 'Wednesday' },
    'day.thu': { kk: 'Бейсенбі', ru: 'Четверг', en: 'Thursday' },
    'day.fri': { kk: 'Жұма', ru: 'Пятница', en: 'Friday' },
    'day.sat': { kk: 'Сенбі', ru: 'Суббота', en: 'Saturday' },
    'day.sun': { kk: 'Жексенбі', ru: 'Воскресенье', en: 'Sunday' },
    'planner.selectRecipe': { kk: '— Рецепт таңдаңыз —', ru: '— Выберите рецепт —', en: '— Select a recipe —' },

    // offline page
    'offline.subtitle': { kk: '«Вкусно» қазір қолжетімсіз. Желіге қосылымды тексеріңіз.', ru: '«Вкусно» сейчас недоступен. Проверьте подключение к сети.', en: '"Vkusno" is unavailable right now. Check your connection.' },
    'offline.waiting': { kk: 'Байланыс күтілуде…', ru: 'Ожидание подключения…', en: 'Waiting for connection…' },
    'offline.retry': { kk: 'Қайта тексеру', ru: 'Проверить снова', en: 'Retry' },
    'offline.reconnecting': { kk: 'Байланыс қалпына келді, қайта бағыттау…', ru: 'Соединение восстановлено, перенаправление…', en: 'Connection restored, redirecting…' },
    'planner.subtitle': { kk: 'Әр күнге рецепт таңдаңыз, сосын барлығын сатып алу тізіміне бір батырмамен қосыңыз.', ru: 'Выберите рецепт на каждый день, затем добавьте всё в список покупок одной кнопкой.', en: 'Pick a recipe for each day, then add everything to the shopping list with one button.' },
    'topRecipes.subtitle': { kk: 'Пайдаланушылар ең жоғары бағалаған рецепттер.', ru: 'Рецепты с самым высоким рейтингом от пользователей.', en: 'The recipes users rated highest.' },
    'topRecipes.bannerTitle': { kk: 'Топ рецепттер', ru: 'Топ рецептов', en: 'Top recipes' },
    'topRecipes.bannerSubtitle': { kk: 'Ең жоғары бағаланған тағамдар', ru: 'Самые высоко оценённые блюда', en: 'The highest-rated dishes' },
  };

  function getLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      return LANGS.indexOf(saved) !== -1 ? saved : 'kk';
    } catch (e) {
      return 'kk';
    }
  }

  function setLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      // ignore
    }
  }

  function t(key) {
    var entry = DICT[key];
    if (!entry) return key;
    var lang = getLang();
    return entry[lang] || entry.kk || key;
  }

  function tf(key, vars) {
    var str = t(key);
    vars = vars || {};
    Object.keys(vars).forEach(function (name) {
      str = str.split('{' + name + '}').join(String(vars[name]));
    });
    return str;
  }

  function applyStatic(root) {
    root = root || document;
    if (document.documentElement) {
      document.documentElement.lang = getLang();
    }
    var nodes = root.querySelectorAll('[data-i18n]');
    nodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      node.textContent = t(key);
    });
    var placeholderNodes = root.querySelectorAll('[data-i18n-placeholder]');
    placeholderNodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n-placeholder');
      node.setAttribute('placeholder', t(key));
    });
  }

  function openPicker() {
    return new Promise(function (resolve) {
      var overlay = document.createElement('div');
      overlay.className = 'vkusno-modal-overlay';

      var modal = document.createElement('div');
      modal.className = 'vkusno-modal';

      var title = document.createElement('h3');
      title.className = 'vkusno-modal-title';
      title.textContent = t('lang.pickTitle');
      modal.appendChild(title);

      var current = getLang();

      function makeOption(lang, labelKey) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn ' + (current === lang ? 'btn-primary' : 'btn-outline');
        btn.style.marginBottom = '10px';
        btn.textContent = t(labelKey) + (current === lang ? ' ✓' : '');
        btn.addEventListener('click', function () {
          document.body.removeChild(overlay);
          resolve(lang);
        });
        return btn;
      }

      modal.appendChild(makeOption('kk', 'lang.kk'));
      modal.appendChild(makeOption('ru', 'lang.ru'));
      modal.appendChild(makeOption('en', 'lang.en'));

      var cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn btn-outline';
      cancelBtn.textContent = t('btn.cancel');
      cancelBtn.addEventListener('click', function () {
        document.body.removeChild(overlay);
        resolve(null);
      });
      modal.appendChild(cancelBtn);

      overlay.appendChild(modal);
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) {
          document.body.removeChild(overlay);
          resolve(null);
        }
      });

      document.body.appendChild(overlay);
    });
  }

  applyStatic();

  global.VkusnoI18n = {
    getLang: getLang,
    setLang: setLang,
    t: t,
    tf: tf,
    applyStatic: applyStatic,
    openPicker: openPicker,
  };
})(window);
