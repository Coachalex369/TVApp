import { useState } from "react";
import { tvShows } from "./shows/data.js";
import ShowSelection from "./shows/ShowSelection.jsx";
import EpisodeList from "./episodes/episodelist.jsx";

function EpisodeDetails({ selectedEpisode }) {
  if (!selectedEpisode) {
    return <p>Please select an episode.</p>;
  }

  return (
    <section>
      <h3>{selectedEpisode.title}</h3>
      <p>
        <strong>Episode Number:</strong> {selectedEpisode.number}
      </p>
      <p>{selectedEpisode.description}</p>
    </section>
  );
}

function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  if (!show) {
    return <p>Please select a show.</p>;
  }

  return (
    <>
      <h2>{show.name}</h2>
      <p>
        <strong>Genre:</strong> {show.genre}
      </p>

      <EpisodeList
        episodes={show.episodes}
        setSelectedEpisode={setSelectedEpisode}
      />

      <EpisodeDetails selectedEpisode={selectedEpisode} />
    </>
  );
}


export default function App() {
  const [showList] = useState(tvShows);
  const [selectedShow, setSelectedShow] = useState(null);

  return (
    <>
      <header>
        <p>React TV</p>
        <ShowSelection shows={showList} setSelectedShow={setSelectedShow} />
      </header>

      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
