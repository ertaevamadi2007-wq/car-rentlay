"use client";

import { useMemo, useState } from "react";

type Car = {
  id: number;
  name: string;
  type: string;
  price: number;
  seats: number;
  transmission: string;
  fuel: string;
  image: string;
  badge?: string;
};

const cars: Car[] = [
  {
    id: 1,
    name: "Mercedes-Benz E-Class",
    type: "Бизнес",
    price: 35000,
    seats: 5,
    transmission: "Автомат",
    fuel: "Бензин",
    badge: "Танымал",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    name: "BMW 5 Series",
    type: "Бизнес",
    price: 45000,
    seats: 5,
    transmission: "Автомат",
    fuel: "Бензин",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    name: "Toyota Camry 70",
    type: "Комфорт",
    price: 45000,
    seats: 5,
    transmission: "Автомат",
    fuel: "Бензин",
    badge: "Үнемді таңдау",
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    name: "Hyundai Sonata",
    type: "Комфорт",
    price: 39000,
    seats: 5,
    transmission: "Автомат",
    fuel: "Бензин",
    image:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 5,
    name: "Porsche 911",
    type: "Спорт",
    price: 75000,
    seats: 2,
    transmission: "Автомат",
    fuel: "Бензин",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 6,
    name: "Range Rover Sport",
    type: "Жол талғамайтын",
    price: 75000,
    seats: 5,
    transmission: "Автомат",
    fuel: "Дизель",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=85",
  },
];

const money = (amount: number) => `${amount.toLocaleString("kk-KZ")} ₸`;

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Барлығы");
  const [chosenCar, setChosenCar] = useState<Car | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [notice, setNotice] = useState("");

  const filteredCars = useMemo(
    () =>
      cars.filter((car) => {
        const matchesSearch = car.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "Барлығы" || car.type === category;
        return matchesSearch && matchesCategory;
      }),
    [search, category]
  );

  const days =
    startDate && endDate
      ? Math.max(
          0,
          Math.ceil(
            (new Date(`${endDate}T00:00:00`).getTime() -
              new Date(`${startDate}T00:00:00`).getTime()) /
              86400000
          )
        )
      : 0;

  const total = chosenCar ? days * chosenCar.price : 0;

  function submitBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!chosenCar || !name.trim() || !phone.trim() || !startDate || !endDate) {
      setNotice("Барлық жолды толтырыңыз.");
      return;
    }
    if (days < 1) {
      setNotice("Қайтару күні алу күнінен кейін болуы керек.");
      return;
    }
    setNotice(
      `Рақмет, ${name}! ${chosenCar.name} көлігіне өтінім қабылданды. Біз сізбен ${phone} нөмірі арқылы байланысамыз.`
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f7f5] text-[#171717]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f7f7f5]/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="text-xl font-black tracking-[0.16em]">
            DRIVE<span className="text-neutral-400">.KZ</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#home" className="transition hover:text-neutral-500">Басты бет</a>
            <a href="#cars" className="transition hover:text-neutral-500">Автокөліктер</a>
            <a href="#about" className="transition hover:text-neutral-500">Біз туралы</a>
            <a href="#contact" className="transition hover:text-neutral-500">Байланыс</a>
          </nav>
          <a
            href="#cars"
            className="rounded-full bg-black px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-700"
          >
            Көлік таңдау
          </a>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden bg-[#171717] text-white">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=90"
            alt="Қара түсті автокөлік"
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/20" />
        </div>
        <div className="relative mx-auto grid min-h-[570px] max-w-7xl items-center px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.35em] text-neutral-300">
              DRIVE.KZ · АСТАНА
            </p>
            <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Сапарыңды
              <br />
              <span className="text-neutral-400">ерекше баста.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-neutral-300">
              Өзіңе лайық автокөлікті таңда. Ыңғайлы, жылдам және сенімді көлік
              жалдау қызметі.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#cars" className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-black transition hover:bg-neutral-200">
                Автокөліктерді көру
              </a>
              <a href="#about" className="rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10">
                Толығырақ
              </a>
            </div>
          </div>
          <div className="mt-12 grid grid-cols-3 gap-3 lg:mt-32">
            {[
              ["24/7", "Қолдау қызметі"],
              ["20+", "Автокөлік"],
              ["100%", "Ыңғайлылық"],
            ].map(([value, label]) => (
              <div key={label} className="border-l border-white/30 pl-3">
                <p className="text-2xl font-black sm:text-3xl">{value}</p>
                <p className="mt-1 text-xs text-neutral-300 sm:text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-4 rounded-2xl border border-black/10 bg-white p-5 shadow-sm md:grid-cols-3 md:p-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">01 / Таңдау</p>
            <h3 className="mt-2 text-lg font-bold">Өзіңе сай көлікті тап</h3>
            <p className="mt-1 text-sm text-neutral-500">Әртүрлі санаттағы автокөліктер.</p>
          </div>
          <div className="border-t border-black/10 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">02 / Брондау</p>
            <h3 className="mt-2 text-lg font-bold">Күндерді белгіле</h3>
            <p className="mt-1 text-sm text-neutral-500">Жалға алу мерзімін көрсет.</p>
          </div>
          <div className="border-t border-black/10 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-400">03 / Сапар</p>
            <h3 className="mt-2 text-lg font-bold">Сапарыңды баста</h3>
            <p className="mt-1 text-sm text-neutral-500">Өтінім қалдыр, біз хабарласамыз.</p>
          </div>
        </div>
      </section>

      <section id="cars" className="mx-auto max-w-7xl px-5 pb-20 pt-8 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-400">БІЗДІҢ АВТОПАРК</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Автокөліктер</h2>
            <p className="mt-3 text-neutral-500">Сапарыңа сәйкес көлікті таңда.</p>
          </div>
          <div className="w-full md:max-w-xs">
            <label htmlFor="search" className="mb-2 block text-xs font-semibold text-neutral-500">Көлік атауы бойынша іздеу</label>
            <input
              id="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Мысалы, Toyota..."
              className="w-full rounded-full border border-black/15 bg-white px-5 py-3 text-sm outline-none transition focus:border-black"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {["Барлығы", "Бизнес", "Комфорт", "Спорт", "Жол талғамайтын"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                category === item ? "bg-black text-white" : "border border-black/15 bg-white hover:bg-neutral-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car) => (
            <article key={car.id} className="group overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden bg-neutral-200">
                <img src={car.image} alt={car.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                {car.badge && <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold">{car.badge}</span>}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-xl font-extrabold">{car.name}</h3>
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold">{car.type}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-500">
                  <span>♙ {car.seats} орын</span>
                  <span>⚙ {car.transmission}</span>
                  <span>⛽ {car.fuel}</span>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
                  <div>
                    <p className="text-xl font-black">{money(car.price)}</p>
                    <p className="text-xs text-neutral-400">1 күнге</p>
                  </div>
                  <button
                    onClick={() => {
                      setChosenCar(car);
                      setNotice("");
                    }}
                    className="rounded-full bg-black px-5 py-3 text-sm font-bold text-white transition hover:bg-neutral-700"
                  >
                    Таңдау
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {filteredCars.length === 0 && (
          <p className="mt-10 rounded-2xl border border-dashed border-black/20 p-10 text-center text-neutral-500">
            Бұл сұраныс бойынша көлік табылмады.
          </p>
        )}
      </section>

      <section id="about" className="bg-[#eaeae7]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-500">БІЗ ТУРАЛЫ</p>
            <h2 className="mt-3 text-4xl font-black leading-tight sm:text-5xl">Жолда жайлылық —<br />біздің басымдығымыз.</h2>
            <p className="mt-6 max-w-xl leading-7 text-neutral-600">
              DRIVE.KZ — автокөлікті жалға алуды жеңіл әрі түсінікті етуге арналған
              жоба. Біздің мақсатымыз — әр клиентке өзіне қолайлы көлікті таңдап,
              сапарын сенімді жоспарлауға көмектесу.
            </p>
            <div className="mt-8">
  <h3 className="text-xl font-bold text-neutral-900">
    Автокөлікті жалға алу шарты
  </h3>
  <div className="mt-4 rounded-2xl border border-neutral-200 p-5">
    <p className="font-semibold text-neutral-800">
      Қажетті құжат
    </p>
    <p className="mt-2 text-neutral-600">
      Жарамды жүргізуші куәлігі болуы міндетті.
    </p>
  </div>
</div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white p-6">
              <p className="text-4xl font-black">01</p>
              <p className="mt-3 font-bold">Қарапайым брондау</p>
              <p className="mt-2 text-sm leading-6 text-neutral-500">Көлікті бірнеше қадаммен таңда.</p>
            </div>
            <div className="mt-8 rounded-2xl bg-black p-6 text-white">
              <p className="text-4xl font-black">02</p>
              <p className="mt-3 font-bold">Әртүрлі таңдау</p>
              <p className="mt-2 text-sm leading-6 text-neutral-300">Әртүрлі қажеттілікке арналған көліктер.</p>
            </div>
            <div className="rounded-2xl bg-black p-6 text-white">
              <p className="text-4xl font-black">03</p>
              <p className="mt-3 font-bold">Ашық бағалар</p>
              <p className="mt-2 text-sm leading-6 text-neutral-300">Жалпы соманы алдын ала есептеу.</p>
            </div>
            <div className="mt-8 rounded-2xl bg-white p-6">
              <p className="text-4xl font-black">04</p>
              <p className="mt-3 font-bold">Кері байланыс</p>
              <p className="mt-2 text-sm leading-6 text-neutral-500">Өтінімнен кейін хабарласамыз.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-black p-8 text-white md:flex-row md:items-center md:p-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-400">БАЙЛАНЫС</p>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">Сапарыңды бүгін жоспарла.</h2>
            <p className="mt-3 text-sm text-neutral-400">Сұрақтарың болса, бізге хабарлас.</p>
          </div>
          <div className="text-sm leading-8 text-neutral-300">
            <p>Қала: Астана, Қазақстан</p>
            <p>Телефон: +7 (700) 000-00-00</p>
            <p>Email: info@drive.kz</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-black/10 px-5 py-7 text-center text-xs text-neutral-500">
        © 2026 DRIVE.KZ · Автокөлік жалдау қызметі
      </footer>

      {chosenCar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4">
          <div className="my-8 w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-400">БРОНДАУ ӨТІНІМІ</p>
                <h2 className="mt-2 text-2xl font-black">{chosenCar.name}</h2>
                <p className="mt-1 text-sm text-neutral-500">{money(chosenCar.price)} / күн</p>
              </div>
              <button onClick={() => { setChosenCar(null); setNotice(""); }} aria-label="Жабу" className="rounded-full bg-neutral-100 px-3 py-2 text-lg hover:bg-neutral-200">×</button>
            </div>
            <form onSubmit={submitBooking} className="mt-7 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold">Аты-жөніңіз</label>
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Аты-жөніңіз" className="w-full rounded-xl border border-black/15 px-4 py-3 outline-none focus:border-black" />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold">Телефон нөмірі</label>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+7 7XX XXX XX XX" className="w-full rounded-xl border border-black/15 px-4 py-3 outline-none focus:border-black" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold">Алу күні</label>
                  <input required type="date" min={new Date().toISOString().slice(0, 10)} value={startDate} onChange={(e) => setStartDate(e.target.value)} className="w-full rounded-xl border border-black/15 px-3 py-3 outline-none focus:border-black" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold">Қайтару күні</label>
                  <input required type="date" min={startDate || new Date().toISOString().slice(0, 10)} value={endDate} onChange={(e) => setEndDate(e.target.value)} className="w-full rounded-xl border border-black/15 px-3 py-3 outline-none focus:border-black" />
                </div>
              </div>
              <div className="rounded-2xl bg-neutral-100 p-4">
                <div className="flex justify-between text-sm text-neutral-500"><span>Жалға алу мерзімі</span><span>{days} күн</span></div>
                <div className="mt-2 flex justify-between font-bold"><span>Жалпы құны</span><span>{money(total)}</span></div>
              </div>
              <button type="submit" className="w-full rounded-full bg-black px-6 py-4 text-sm font-bold text-white transition hover:bg-neutral-700">Өтінім жіберу</button>
              {notice && <p role="status" className="rounded-xl bg-neutral-100 p-3 text-sm leading-6">{notice}</p>}
              <p className="text-center text-xs leading-5 text-neutral-400">Бұл оқу жобасының демонстрациялық нұсқасы. Өтінім серверге жіберілмейді және дерекқорда сақталмайды.</p>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

