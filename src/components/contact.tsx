import { CONTACT_DATA } from "../shared/data/contact.data";

export default function Contact() {
  return (
    <section id="contact" className="items-center max-w-[1420px] m-auto px-8 lg:px-20 py-24">
      <h2 className="text-4xl md:text-5xl font-medium mb-10">
        Контактная информация
      </h2>

      <div className="grid md:grid-cols-2 gap-12">
        
        <div className="space-y-8">
          <div>
            <p className="text-gray-400 text-xl mb-2">Адрес</p>
            <p className="text-xl font-medium max-w-xs">
              {CONTACT_DATA.address}
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-xl mb-2">Номер телефона</p>
            <p className="text-xl font-medium">{CONTACT_DATA.phone}</p>
          </div>

          <div>
            <p className="text-gray-400 text-xl mb-2">Электронная почта</p>
            <p className="text-xl font-medium">{CONTACT_DATA.email}</p>
          </div>
        </div>


        <div className="grid justify-end">
          <h3 className="text-gray-400 text-xl mb-4">Запись на приём</h3>

          <form className="space-y-4 max-w-[400px]">
            <input
              type="text"
              placeholder="Имя"
              className="w-full rounded-full border border-gray-300 px-6 py-3 outline-none focus:border-[#9DD2FF]"
            />

            <input
              type="tel"
              placeholder="+7 (000) 000-00-00"
              className="w-full rounded-full border border-gray-300 px-6 py-3 italic outline-none focus:border-[#9DD2FF]"
            />

            <p className="text-xs text-gray-500 leading-snug">
              Нажимая на кнопку "Записаться", Вы подтверждаете, что ознакомлены
              с Политикой конфиденциальности
            </p>

            <button
              type="submit"
              className="rounded-full border border-[#9DD2FF] text-[#9DD2FF] px-10 py-3 text-lg hover:bg-[#9DD2FF] hover:text-white transition-colors"
            >
              Записаться
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}