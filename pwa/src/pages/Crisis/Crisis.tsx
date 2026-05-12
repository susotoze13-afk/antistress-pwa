export default function Crisis() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 gap-6 text-center">
      <div className="w-full h-2 bg-error rounded-full mb-4" />
      <h1 className="text-2xl font-bold text-text-primary">Тебе нужна помощь прямо сейчас</h1>
      <p className="text-text-secondary">Позвони на бесплатную горячую линию</p>
      <a href="tel:88002000122" className="text-[44px] font-bold text-text-primary block">
        8-800-2000-122
      </a>
      <a href="tel:88002000122"
        className="w-full max-w-sm h-16 rounded-2xl bg-error text-white font-bold text-xl
                   flex items-center justify-center animate-pulse">
        Позвонить
      </a>
      <p className="text-text-secondary text-sm">Бесплатно · Анонимно · 24/7</p>
      <p className="text-text-primary font-medium mt-4">Ты не один. Этот момент пройдёт.</p>
    </div>
  )
}
