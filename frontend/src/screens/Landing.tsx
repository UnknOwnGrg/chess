import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();


  return (
    <div className="flex justify-center">
        <div className="pt-8 max-w-5xl">
          <div className="grid grid-col-1 gap-4 md:grid-cols-2">
            <div className="flex justify-center md:flex flex-row ml-4">
              <img  src={'/chessBoard.webp'} alt="Chess board" />
            </div>
            <div>
              <h1 className="text-4xl text-white font-bold">Play chess online in the #1 Site!</h1>
              <p className="text-lg mt-2 text-white">Play chess with your friends</p>
             
              <div className="mt-8 justify-center">
                <button onClick={() => {
                  navigate("/game")
                }} className="bg-green-500 hover:bg-green-700 text-white text-2xl font-bold py-2 px-8 rounded">Play Online</button>
              </div>
            </div>
          </div>

        </div>
    </div>
  )
}

export default Landing
