<p align="center"><img src="site/icon.svg" width="96" alt=""></p>
<h1 align="center">Anjin</h1>
<p align="center"><b>Your whole Kodi, in your hand.</b><br>A web interface for <a href="https://kodi.tv">Kodi</a> on your phone, tablet or computer. One add-on, nothing else to run.</p>
<p align="center"><a href="https://casbitton.github.io/anjin-repository/"><b>See it in action</b></a> · <a href="#install"><b>Install</b></a></p>

![Anjin on a computer, offering to resume a half-watched film](site/img/home-desk.webp)

<p align="center">
  <img src="site/img/remote-phone.webp" width="23%" alt="The remote, with a ring for moving around the TV">
  <img src="site/img/playing-phone.webp" width="23%" alt="A film playing, controlled from a phone">
  <img src="site/img/film-phone.webp" width="23%" alt="A film's page with a Resume button">
  <img src="site/img/movies-phone.webp" width="23%" alt="The film library as a grid of posters">
</p>

## What you can do

- **Use it as your remote.** Move around the TV, type into its search boxes, change audio and subtitles. Video always plays on Kodi, never in the browser.
- **Answer the TV from the sofa.** Questions, lists and menus that Kodi puts on the TV show up on your phone, and See the TV shows its screen beside the keys.
- **Run the evening.** A live timeline with the finish time, a queue you can drag into order, bookmarks, saved and smart playlists.
- **Enjoy your library.** Films, sets, shows, music, music videos, files and live TV, with your own artwork and filters that combine.
- **Fix things as you go.** Edit details and artwork, pick the right match, manage versions and extras, one title or many.
- **Set Kodi up.** Kodi and skin settings, add-ons, sources and profiles.
- **Make it yours.** Dark, light or automatic, eight accent colours and keyboard shortcuts.

![Now playing with the queue open](site/img/queue-desk.webp)

![A TV show's page](site/img/show-desk.webp)

![The TV guide](site/img/guide-desk.webp)

## Install

Six steps on the TV. The menu names are Kodi 22's. Your phone or computer needs to be on the same network as Kodi.

1. **Turn on web control.** In **Settings › Services › Control**, set a **Password** first (the username is already `kodi`). Then turn on **Allow remote control via HTTP** and **Allow remote control from applications on other systems**, and answer **Yes** to each of Kodi's warnings.
2. **Allow add-ons from a zip file.** Turn on **Settings › System › Add-ons › Unknown sources** and choose **Yes** at the warning. Kodi warns you because any zip you install this way gets access to the device. You can turn it off again after step 4.
3. **Add the address.** In **Settings › File manager › Add source**, select **[Enter path…]**, type `https://casbitton.github.io/anjin-repository` and choose **OK**. Then type `Anjin` in the name box and choose **OK**.
4. **Install the repository.** Open **Add-ons**, then the open box icon at the top left, **Install from zip file**, **Anjin** and [`repository.anjin-1.0.0.zip`](https://casbitton.github.io/anjin-repository/repository.anjin-1.0.0.zip).
5. **Install Anjin.** Choose **Install from repository › Anjin repository › Web interface › Anjin › Install**.
6. **Choose it.** In **Settings › Services › Control › Web interface**, pick **Anjin**. Kodi carries on with its old web interface until you do.

Then open `http://<your Kodi's address>:8080` in a browser and enter the username and password. Kodi keeps Anjin up to date.

**Stay safe.** Set a web password: without one, anyone on your network can control Kodi. Keep Kodi off the public internet, and use a VPN from outside your home.

## Go back to an earlier version

Open **Add-ons › My add-ons › Web interface › Anjin › Versions** and pick an earlier number marked **Anjin repository**. Then close Anjin in your browser and open it again. Kodi stays there until you turn **Auto-update** back on from the same page. It then updates at its next check, or press **Update** to do it now.

While **Auto-update** is on and a newer version is waiting, Kodi shows **Update** in place of **Versions**. Turn **Auto-update** off to see it.

## Report a problem

[Open a report](https://github.com/casbitton/anjin-repository/issues/new/choose). Reports are public, so leave out passwords, network addresses and personal details.

## Good to know

Tested on Kodi 22 and 21.3. Chapter marks, setting what a source contains and looking music up again need Kodi 22. A few jobs that Kodi only offers on its own screens, such as importing a library, setting a lock code, creating profiles and arranging channels, are worked through See the TV.

This repository holds the finished builds that Kodi updates from. Anjin is free, under the MIT licence.

Anjin is independent. It is not affiliated with or endorsed by Team Kodi or the XBMC Foundation. The films, shows, albums and people in these pictures are made up.
