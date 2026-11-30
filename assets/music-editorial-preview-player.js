/* Vitrola Belchior Lab — somente player oficial Spotify. Nenhum MP3 é hospedado aqui.
 * API: https://developer.spotify.com/documentation/embeds/references/iframe-api
 * O controle de volume não faz parte do IFrame API; use o player/dispositivo.
 */
(function () {
  "use strict";
  const albums = [
    { title: "Alucinação", artist: "Belchior", year: "1976", genre: "MPB", id: "2AwtTIdUFaUl69alioeFut",
      note: "Um disco para ouvir com atenção: palavra, inquietação e um Brasil inteiro nas entrelinhas." },
    { title: "Cartola (1976)", artist: "Cartola", year: "1976", genre: "Samba", id: "1I9bhj5qpHvIBIPWXZUXAt",
      note: "Um encontro com O Mundo É Um Moinho, As Rosas Não Falam e o samba que permanece." },
    { title: "Verde Que Te Quero Rosa", artist: "Cartola", year: "1977", genre: "Samba", id: "4eg7RnkSQfHphqQKK6x0UT",
      note: "Cartola de novo: melodias, lembranças e palavras que parecem conversar conosco." },
    { title: "Belchior (1974)", artist: "Belchior", year: "1974", genre: "MPB", id: "33QkfOhtj0BGPEy05vAcdy",
      note: "Os primeiros registros de uma voz que continuaria cantando dúvidas, caminhos e escolhas." }
  ];
  const $ = id => document.getElementById(id);
  const holder = $("spotify-embed"), status = $("playback-status");
  if (!holder || !status) return;
  const playButton = $("toggle-play"), record = $("vinyl-disc"), led = $("turntable-led");
  const disclosure = $("spotify-disclosure");
  const progress = $("player-progress"), clock = $("player-current"), durationLabel = $("player-duration");
  const formatTime = ms => {
    const seconds = Math.max(0, Math.floor(ms / 1000));
    return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
  };
  function resetClock() {
    if (progress) { progress.max = 100; progress.value = 0; }
    if (clock) clock.textContent = "0:00";
    if (durationLabel) durationLabel.textContent = "—:—";
  }
  const discButtons = Array.from(document.querySelectorAll("[data-disc]"));
  let selected = 0, controller = null, fallback = false, isPlaying = false;

  const albumUrl = album => "https://open.spotify.com/album/" + album.id;
  const embedUrl = album => "https://open.spotify.com/embed/album/" + album.id;

  function updatePlaybackState(playing) {
    isPlaying = Boolean(playing);
    record.classList.toggle("playing", isPlaying);
    led.classList.toggle("on", isPlaying);
    playButton.textContent = isPlaying ? "Ⅱ" : "▶";
    playButton.setAttribute("aria-label", isPlaying ? "Pausar no Spotify" : "Reproduzir no Spotify");
    playButton.title = isPlaying ? "Pausar no Spotify" : "Reproduzir no Spotify";
  }

  function createNativeEmbed() {
    // Fallback se o script da API for bloqueado, adiado ou não estiver disponível.
    if (controller || fallback) return;
    fallback = true;
    const iframe = document.createElement("iframe");
    iframe.title = "Player Spotify — " + albums[selected].title;
    iframe.src = embedUrl(albums[selected]);
    iframe.width = "100%";
    iframe.height = "152";
    iframe.loading = "lazy";
    iframe.setAttribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
    iframe.setAttribute("allowfullscreen", "");
    holder.replaceChildren(iframe);
    playButton.disabled = true;
    status.textContent = "Abra o player oficial do Spotify para reproduzir ou pausar.";
  }

  function setAlbum(index) {
    selected = (index + albums.length) % albums.length;
    const album = albums[selected];
    $("album-title").textContent = album.title;
    $("album-meta").textContent = album.artist + " · " + album.year + " · " + album.genre;
    $("album-note").textContent = album.note;
    $("spotify-open").href = albumUrl(album);
    discButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === selected)));
    updatePlaybackState(false);
    resetClock();
    if (controller) {
      try {
        // Troca só o álbum. Não inicia áudio sem ação do visitante.
        controller.pause();
        controller.loadEntity(albumUrl(album));
        status.textContent = album.title + " selecionado. Toque no player oficial do Spotify para ouvir.";
      } catch (error) {
        status.textContent = "Não foi possível trocar no player. Use o link Abrir no Spotify.";
      }
    } else if (fallback) {
      const iframe = holder.querySelector("iframe");
      if (iframe) {
        iframe.title = "Player Spotify — " + album.title;
        iframe.src = embedUrl(album);
      }
      status.textContent = album.title + " selecionado. Use os controles do Spotify.";
    } else {
      status.textContent = "Preparando " + album.title + " no Spotify…";
    }
  }

  discButtons.forEach(button => {
    button.addEventListener("click", () => setAlbum(Number(button.dataset.disc)));
  });
  $("previous-disc").addEventListener("click", () => setAlbum(selected - 1));
  $("next-disc").addEventListener("click", () => setAlbum(selected + 1));

  playButton.addEventListener("click", () => {
    if (!controller) {
      if (disclosure) disclosure.open = true;
      status.textContent = "Use os controles dentro do Spotify.";
      return;
    }
    try {
      if (disclosure) disclosure.open = true;
      if (isPlaying) controller.pause();
      else controller.play();
      status.textContent = "Comando enviado ao Spotify. Se necessário, use o botão no player.";
    } catch (error) {
      status.textContent = "Use o botão de reprodução dentro do Spotify.";
    }
  });

  // Precisamos registrar a função antes de carregar o script externo (após este arquivo).
  window.onSpotifyIframeApiReady = function (IFrameAPI) {
    if (fallback || controller || !IFrameAPI || typeof IFrameAPI.createController !== "function") return;
    try {
      IFrameAPI.createController(holder, {
        url: albumUrl(albums[selected]), width: "100%", height: 152
      }, function (embedController) {
        if (fallback) {
          if (embedController && typeof embedController.destroy === "function") embedController.destroy();
          return;
        }
        controller = embedController;
        playButton.disabled = false;
        status.textContent = "Spotify pronto. Use o botão acima ou os controles do player.";
        controller.addListener("playback_update", function (event) {
          const state = event && event.data;
          if (!state) return;
          const playing = !state.isPaused && !state.isBuffering;
          updatePlaybackState(playing);
          if (Number.isFinite(state.duration) && state.duration > 0 && Number.isFinite(state.position)) {
            if (progress) { progress.max = state.duration; progress.value = Math.max(0, Math.min(state.duration, state.position)); }
            if (clock) clock.textContent = formatTime(state.position);
            if (durationLabel) durationLabel.textContent = formatTime(state.duration);
          }
          status.textContent = playing
            ? "Tocando pelo Spotify."
            : (state.isBuffering ? "Spotify carregando a faixa…" : "Reprodução pausada no Spotify.");
        });
      });
    } catch (error) {
      createNativeEmbed();
    }
  };
  if (disclosure) disclosure.addEventListener("toggle", function () {
    // Nunca deixar áudio tocando com o player oficial escondido.
    if (!disclosure.open && isPlaying && controller) {
      controller.pause();
    }
  });
  resetClock();
  window.setTimeout(createNativeEmbed, 9000);
})();
