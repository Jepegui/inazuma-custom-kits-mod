# Custom Kits – kits and crests for Inazuma Fantasy

**English** · [Português](#português) · [Español](#español)

Custom Kits is a small app that runs in your browser, on your own PC. With it you can make new **kits** and **crests** for *Inazuma Eleven: Victory Road* with the **Inazuma Fantasy** mod. Everything you make is sold in the game's General Store. The game's own kits and crests stay as they are.

- **Kits:** start from any of the game's kits, change its colours, add crests and sponsors, and set the back number's colours. You can see it on the game's own 3D models. The app also makes the kit's icon and the player cards in the game's style. A kit you made can be **edited** (whoever bought it gets the new version) or **copied** into a new one.
- **Crests:** start from one of the game's crests and recolour it, or use a picture of your own (for example a PNG of your club's badge). The app can remove a plain background. Your crests get a tab of their own in the crest picker.
- **No clashes with other mods:** the app looks at the numbers used by the mods in the game's `mods` folder and gives each kit and crest a free one, so none goes missing in the game.
- **Languages:** English, Portuguese and Spanish.

## Download and use

1. Go to [**Releases**](../../releases) and download `CustomKits-2.7.zip`. It holds the app and the **reference** folder (the game's files the app reads).
2. **Unzip it** in a folder of its own, for example `C:\Games\Custom Kits`: **not** inside the game's `mods` folder and **not** inside `Program Files`. You get `Custom Kits.bat`, `custom-kits.html`, `link-mods.ps1` and the `reference` folder (with a `data` folder inside it). The reference folder gives you every kit base, the game's crests, the 3D view and the player cards.
3. Always open the app with **Custom Kits.bat**. It creates a `mods` folder next to the app and, while the app is open, links the mods you make into the game's `mods` folder.
4. Choose the app's **mods** folder (the one next to `custom-kits.html`). Then, in the bar at the top, paste the game's **mods** folder (the one next to `nie.exe`, for example `C:\Program Files (x86)\Steam\steamapps\common\INAZUMA ELEVEN Victory Road\mods`) and click **Save**.
5. Click **Connect the reference folder…** and choose the `reference` folder. The app remembers both folders. Next time they come back by themselves, or with one click on **Reconnect**.
6. Make a kit or a crest, then switch on the **Custom Kits** mod in the game's **Mods** screen.

Your kits and crests live in the app's `mods` folder, so a Fantasy update (its installer deletes the game's `mods` folder) does not take them: open the app again with **Custom Kits.bat** and they are linked again. The game can stay in `Program Files`; only the app has to be outside it, because Edge and Chrome do not let a page open folders inside `Program Files`, `Windows` or `AppData`.

### More than one mod

At the top of the app, **Mod** shows which mod you are working on. Click **+ New** to make another one with its own name, for example «Liga Portugal Kits» and «Inazuma Alternative Kits». Each one is a folder of its own in the app's `mods` folder and is switched on or off on its own in the game's Mods screen. **Rename** changes the name the Mods screen shows.

Always close the game before you generate or delete anything. Before you delete a kit or a crest, take it off your teams.

The app only reads the folders you choose and only writes inside its own mods (`mods\CustomKits` and the ones you make with it). Nothing leaves your computer. Keep the app's folder: your mods live in it.

### Requirements

- Windows with Microsoft Edge (it comes with Windows) or Google Chrome. The app uses the browser's File System Access API.
- Inazuma Fantasy 0.6.0 or later (game v7.3.1), with Victory Road Deluxe.
- Do not use online play or cross-save with mods.

## For developers

The app is plain HTML and JavaScript, with no dependencies. The sources are in [`src`](src):

| File | What it does |
|---|---|
| `page.html` | The page and its styles |
| `app.js` | The kit editor, the mod's files (VRFW), the shop entries |
| `emblems.js` | The crest editor |
| `busts.js` | Player cards and kit icons (WebGL renders of the game's meshes) |
| `viewer3d.js` | G4MD/G4MG mesh reader and the 3D preview |
| `lib/folders.js` | The folders the app remembers, and reconnecting them (the same file in the three apps) |
| `codec.js` | BC7 encoder/decoder and the G4TX texture container |
| `i18n.js` | The interface's languages |
| `data/` | The catalogue of bases, the portrait poses and the texture headers |

To build `app/custom-kits.html` from the sources, run:

```
python build.py
```

## Credits

- **Victory Mods**: the skeleton poses used for the player cards and the kit icons (`src/data/poses.json`, from its `pose_avatar.npz`).
- **IECross**: the texture header used for the player cards, and how the game names its card textures.
- **VRFW**, **Victory Road Deluxe** and **Inazuma Fantasy**: the framework and the mods this app writes for. **BetterQoL**: the kits without sponsors of the earlier versions.
- The BC7 tables and decode flow follow **bimg** and **texture2ddecoder** (MIT / BSD-2).

*Inazuma Eleven* and everything from the game belong to LEVEL-5. This is a fan project, not affiliated with LEVEL-5.

## License

[GPL-3.0](LICENSE). You can fork, change and share this project. Copies and changed versions must keep the credits and the same license, and their source code must stay open. If you publish your own version, please let me know by opening an issue.

---

## Português

O Custom Kits é uma app que corre no browser, no teu PC, e cria **equipamentos** e **emblemas** novos para o *Inazuma Eleven: Victory Road* com o mod **Inazuma Fantasy**. Ficam à venda na loja geral do jogo; os do jogo ficam como estão. A app está em inglês, português e espanhol.

Para usar:
1. Em [**Releases**](../../releases), descarrega o `CustomKits-2.7.zip`. Tem a app e a pasta **reference** (os ficheiros do jogo que a app lê).
2. **Descomprime-o** numa pasta própria, por exemplo `C:\Games\Custom Kits`: **não** dentro da pasta `mods` do jogo nem dentro de `Program Files`. A pasta reference dá-te todas as bases, os emblemas do jogo, o 3D e os cartões dos jogadores.
3. Abre sempre a app pelo **Custom Kits.bat**: cria uma pasta `mods` ao lado da app e, enquanto a app está aberta, liga os teus mods à pasta `mods` do jogo.
4. Escolhe a pasta **mods** da app (a que está ao lado do `custom-kits.html`). Depois, na barra de cima, cola a pasta **mods** do jogo (a que está ao lado do `nie.exe`) e carrega em **Guardar**.
5. Carrega em **Ligar a pasta reference…** e escolhe a pasta `reference`. A app lembra-se das duas pastas. Da próxima vez voltam sozinhas ou com um clique em **Religar**.
6. Cria um equipamento ou um emblema e liga o mod **Custom Kits** no ecrã **Mods** do jogo. Fecha sempre o jogo antes de gerar ou apagar alguma coisa.

Os teus equipamentos e emblemas ficam na pasta `mods` da app, por isso uma atualização do Fantasy (o instalador apaga a pasta `mods` do jogo) não os leva: volta a abrir a app pelo **Custom Kits.bat** e ficam ligados outra vez. O jogo pode ficar em `Program Files`; só a app tem de ficar fora.

A app vê os números usados pelos mods da pasta `mods` do jogo e dá um livre a cada equipamento e emblema, para nenhum desaparecer no jogo.

Podes ter vários mods: em cima, em **Mod**, carrega em **+ Novo** para criar outro com nome próprio (por exemplo «Liga Portugal Kits»). Cada um é uma pasta própria e liga-se à parte no ecrã Mods do jogo.

## Español

Custom Kits es una aplicación que funciona en el navegador, en tu PC, y crea **equipaciones** y **escudos** nuevos para *Inazuma Eleven: Victory Road* con el mod **Inazuma Fantasy**. Se venden en la tienda general del juego; los del juego no cambian. La aplicación está en inglés, portugués y español.

Para usarla:
1. En [**Releases**](../../releases), descarga `CustomKits-2.7.zip`. Tiene la aplicación y la carpeta **reference** (los archivos del juego que la aplicación lee).
2. **Descomprímelo** en una carpeta propia, por ejemplo `C:\Games\Custom Kits`: **no** dentro de la carpeta `mods` del juego ni dentro de `Program Files`. La carpeta reference te da todas las bases, los escudos del juego, la vista 3D y las tarjetas de los jugadores.
3. Abre siempre la aplicación con **Custom Kits.bat**: crea una carpeta `mods` junto a la aplicación y, mientras la aplicación está abierta, enlaza tus mods con la carpeta `mods` del juego.
4. Elige la carpeta **mods** de la aplicación (la que está junto a `custom-kits.html`). Después, en la barra de arriba, pega la carpeta **mods** del juego (la que está junto a `nie.exe`) y pulsa **Guardar**.
5. Pulsa **Conectar la carpeta reference…** y elige la carpeta `reference`. La aplicación recuerda las dos carpetas. La próxima vez vuelven solas o con un clic en **Reconectar**.
6. Crea una equipación o un escudo y activa el mod **Custom Kits** en la pantalla **Mods** del juego. Cierra siempre el juego antes de generar o borrar algo.

Tus equipaciones y escudos se guardan en la carpeta `mods` de la aplicación, así que una actualización de Fantasy (el instalador borra la carpeta `mods` del juego) no se los lleva: vuelve a abrir la aplicación con **Custom Kits.bat** y quedan enlazados otra vez. El juego puede quedarse en `Program Files`; solo la aplicación tiene que estar fuera.

La aplicación mira los números que usan los mods de la carpeta `mods` del juego y da uno libre a cada equipación y escudo, para que ninguno desaparezca en el juego.

Puedes tener varios mods: arriba, en **Mod**, pulsa **+ Nuevo** para crear otro con su propio nombre (por ejemplo «Liga Portugal Kits»). Cada uno es una carpeta propia y se activa por separado en la pantalla Mods del juego.
