import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function ContactUs() {
  return (
    <section className="bg-[#E7F5FF] min-h-screen flex items-center justify-center px-6 py-12">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Kiri: Form */}
        <div>
          <h2 className="text-3xl font-bold text-[#0B1D39] mb-2">Contact Us</h2>
          <p className="text-[#0B1D39] text-base mb-6">
            Please feel free to contact us and we will get back to you as soon
            as we can.
          </p>

          <form className="space-y-4 ml-10">
            <div>
              <label className="text-sm text-gray-500 block mb-1">
                Your name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-full border border-gray-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#02D3F5]"
              />
            </div>
            <div>
              <label className="text-sm text-gray-500 block mb-1">
                Your Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-gray-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#02D3F5]"
              />
            </div>
            <div>
              <label className="text-sm text-gray-500 block mb-1">
                Your Message
              </label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#02D3F5]"
              ></textarea>
            </div>
            <button
              type="button"
              className="text-white bg-blue-600 hover:bg-blue-700 font-medium rounded-md text-sm px-4 h-10 block w-full mt-4 cursor-pointer"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Kanan: Gambar + Info Kontak */}
        <div className="text-[#0B1D39] ml-10 text-sm flex flex-col items-center md:items-start">
          {/* Gambar ilustrasi */}
          <img
            src="../assets/Contact.png"
            alt="Contact Illustration"
            className="w-64"
          />

          {/* Info kontak */}
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <FiMapPin className="text-gray-500 mt-1" />
              <p className="text-gray-500 mt-1">
                Jln. Pekapuran Kel. Curug Kec. Cimanggis Depok.
              </p>
            </div>

            <div className="flex items-start space-x-3">
              <FiPhone className="text-gray-500 mt-1" />
              <p className="text-gray-500 mt-1">Telp. (021) 8744810</p>
            </div>

            <div className="flex items-start space-x-3">
              <FiMail className="text-gray-500 mt-1" />
              <p className="text-gray-500 mt-1">taruna@smktarunabhakti.net</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
