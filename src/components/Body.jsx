import React, { useState } from "react";
import BannerImage from "../assets/images/spy_carousel 1.jpg"; // Ảnh banner gốc
import OnePieceImages from "../assets/images/One-piece 1.jpg";
import BorutoImages from "../assets/images/boruto-naruto-next-generations 1.jpg";
import SpyFamilyImages from "../assets/images/spy_card 1.jpg";
import ShingekiImages from "../assets/images/attackontitan 1.jpg";
import TsubasaImages from "../assets/images/captsu_card 1.jpg";
import AoashiImages from "../assets/images/aoashi_card 1.jpg";

// Danh sách phim
const movies = [
  {
    id: 1,
    name: "One Piece",
    episode: "1018",
    image: OnePieceImages,
    description:
      "One Piece là bộ truyện tranh dành cho thiếu niên của tác giả nổi tiếng Oda Eiichiro. Bộ manga này được chuyển thể thành một series anime nhiều tập hài hước, đặc sắc. Phim Đảo Hải Tặc mở đầu câu chuyện bằng cảnh xử tử vua hải tặc Gol D. Roger. Trước khi chết ông đã tiết lộ rằng mình có một kho báu được giấu ngoài biển. Nếu ai tìm thấy kho báu thì chúng sẽ thuộc về người đó. Rất nhiều người gan dạ đã đổ xô ra biển để tìm kiếm kho báu bí ẩn của vua hải tặc Gol D. Roger.",
  },
  {
    id: 2,
    name: "Boruto",
    episode: "250",
    image: BorutoImages,
    description:
      "Boruto: Naruto Next Generations kể về thế hệ sau của Naruto. Bộ phim vẫn lấy bối cảnh là thế giới Ninja nhưng nhân vật chính lần này lại là Uzumaki Boruto, con trai của Uzumaki Naruto và Hyuga Hinata. Đồng hành cùng Naruto trong lần quay lại này là Sarada Uchiha là con gái của Sasuke Uchiha, Sakura Haruno và Mitsuki – “con” của Orochimaru.",
  },
  {
    id: 3,
    name: "Spy x Family",
    episode: "07",
    image: SpyFamilyImages,
    description:
      "Bộ phim là phần phim điện ảnh của series anime nổi tiếng Spy x Family. Trong bộ phim lần này, sau khi nhận được yêu cầu thay thế mình trong Chiến dịch Strix, Loid Forger quyết định giúp con gái Anya chiến thắng trong cuộc thi nấu ăn tại Học viện Eden bằng cách nấu bữa ăn yêu thích của hiệu trưởng để tránh bị thay thế khỏi nhiệm vụ mật. Nhưng từ đây, gia đình Forger phát hiện ra bí mật kinh hoàng ảnh hưởng đến hòa bình thế giới",
  },
  {
    id: 4,
    name: "Attack on Titan",
    episode: "28",
    image: ShingekiImages,
    description:
      "Câu chuyện của Đại chiến Titan tập trung vào một nền văn minh bên trong ba bức tường đồ sộ quây tròn đồng tâm, nơi được cho là duy nhất mà nhân loại còn tồn tại. Ba bức tường được đặt tên theo tên ba người con gái của vị vua đầu tiên có tên là Maria, Rose và Sina. Người dân ở đó, được gọi là dân tộc Eldia, đã tin rằng hơn một trăm năm trước, loài người đã bị đẩy đến bờ vực tuyệt chủng sau sự xuất hiện của những người khổng lồ hình dáng con người, được gọi là Titan.",
  },
  {
    id: 5,
    name: "Captain Tsubasa",
    episode: "28",
    image: TsubasaImages,
    description:
      "Tsubasa Oozora là nhân vật chính trong bộ truyện này. Khi còn nhỏ, cậu đã thoát chết nhờ một quả bóng bất ngờ. Điều đó đã thúc đẩy cậu trở thành một fan hâm mộ bóng đá. Câu chuyện tập trung vào các trận đấu bóng đá hấp dẫn, đem lại những bất ngờ cho khán giả. Đây là bản làm lại của 'Tsubasa Giấc mơ sân cỏ', với những chi tiết được thêm hoặc bỏ, để cộng thêm nét đặc trưng vào bộ truyện. Bộ phim này đã làm vợi lên kí ức về tuổi thơ của biết bao người.",
  },
  {
    id: 6,
    name: "Ao Ashi",
    episode: "28",
    image: AoashiImages,
    description:
      "Ashito Aoi là một cầu thủ bóng đá trẻ, đầy khát vọng đến từ một thị trấn vùng nông thôn ở Nhật Bản. Hy vọng vào được một trường trung học với một câu lạc bộ bóng đá giỏi đã tan thành mây khói khi anh gây ra một sự cố trong một trận đấu quan trọng cho đội của mình, dẫn đến việc họ bị loại khỏi giải đấu. Tuy nhiên, anh đã lọt vào mắt xanh của một người quan trọng tình cờ đến thăm từ Tokyo. Mọi chuyện sẽ diễn ra như thế nào đối với Ashito?",
  },
];

const Body = () => {
  // State lưu trữ phim được chọn, mặc định là null
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Khi click vào phim, cập nhật state
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <div className="bg-gray-800 text-white min-h-screen">
      <h2 className="text-[30px] font-bold py-8 px-10">Explore</h2>
      <p className="p-4 text-[22px] px-10 font-thin text-gray-500">
        What are you gonna watch today?
      </p>

      {/* Banner hiển thị thông tin phim */}
      <div className="relative flex justify-center px-10">
        <img
          src={selectedMovie ? selectedMovie.image : BannerImage} // Nếu chưa chọn phim, hiển thị banner gốc
          alt="Movie Banner"
          className="rounded-3xl w-full max-w-[11300px] h-auto filter brightness-75"
        />
        <div className="absolute left-20 bottom-10 text-white">
          {selectedMovie ? (
            <>
              <h1 className="p-4 text-3xl font-bold">{selectedMovie.name}</h1>
              <p className="ps-4 max-w-[600px]">{selectedMovie.description}</p>
            </>
          ) : (
            <>
              <h1 className="p-4 text-3xl font-bold">Weather With You</h1>
              <p className="ps-4 max-w-[600px]">
                Corrupt politicians, frenzied nationalists, and other
                warmongering forces constantly jeopardize the thin veneer of
                peace between neighboring countries Ostania and Westalis.
              </p>
            </>
          )}
        </div>
      </div>

      <div>
        <h2 className="text-[30px] font-bold py-8 px-10">New Release</h2>
      </div>

      {/* Grid chứa 6 ảnh */}
      <div className="flex justify-center px-10">
        <div className="grid grid-cols-6 gap-6 max-w-[1300px] w-full">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="relative group cursor-pointer"
              onClick={() => handleMovieClick(movie)}
            >
              <img
                src={movie.image}
                alt={movie.name}
                className="w-full h-auto object-cover rounded-lg transition duration-300 transform group-hover:scale-105 group-hover:brightness-50"
              />
              <div className="absolute bottom-0 left-0 w-full text-center opacity-0 group-hover:opacity-100 transition duration-300 p-2 rounded-b-lg">
                <p className="text-lg font-semibold mb-1">
                  Episode {movie.episode}
                </p>
                <p className="text-xl font-bold">{movie.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Body;








