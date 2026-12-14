# Release history

## v5.3.3 (2026-12-14)

### Bug Fixes

- Preserve list-valued queryable selections across refreshes
  ([#311](https://github.com/CS-SI/eodag-labextension/pull/311),
  [`d034563`](https://github.com/CS-SI/eodag-labextension/commit/d034563edad23214f95d26ce31eefa3fad6ec3ba))

- Preserve parameter dropdown value casing
  ([#312](https://github.com/CS-SI/eodag-labextension/pull/312),
  [`e909bd7`](https://github.com/CS-SI/eodag-labextension/commit/e909bd7085b87a14c41a68d146defe58044fb0fd))

- **map**: Preserve last valid settings for unfinished coordinates
  ([#313](https://github.com/CS-SI/eodag-labextension/pull/313),
  [`c1c320c`](https://github.com/CS-SI/eodag-labextension/commit/c1c320c9743d6cb217817a4f006a19811f789883))

### Build System

- **deps**: Bump dompurify from 3.4.17 to 3.5.1
  ([#319](https://github.com/CS-SI/eodag-labextension/pull/319),
  [`5cf41f2`](https://github.com/CS-SI/eodag-labextension/commit/5cf41f2dbffd9bada0eed7df1f5aeefc95587e84))

- **deps**: Patch vulnerable cross-spawn and ws versions
  ([#317](https://github.com/CS-SI/eodag-labextension/pull/317),
  [`dd3bfe8`](https://github.com/CS-SI/eodag-labextension/commit/dd3bfe8f6a621ccfd56d686e8b81c4013bf1e5a8))

- **deps**: Patch vulnerable glob and minimatch dependencies
  ([#314](https://github.com/CS-SI/eodag-labextension/pull/314),
  [`4e233bb`](https://github.com/CS-SI/eodag-labextension/commit/4e233bbe73a15d5b3bcbdf3598ddf3b59405f804))

- **deps**: Resolve cross-spawn, glob and minimatch security alerts
  ([#320](https://github.com/CS-SI/eodag-labextension/pull/320),
  [`65b7d40`](https://github.com/CS-SI/eodag-labextension/commit/65b7d4075c3d0983c3bb1239224e25ac76292851))

- **deps**: Resolve vulnerable cross-spawn and glob versions
  ([#318](https://github.com/CS-SI/eodag-labextension/pull/318),
  [`015a309`](https://github.com/CS-SI/eodag-labextension/commit/015a3091cd82bb5abdb24af5196d469b3bff1df6))

### Documentation

- Add test instructions to contributing guide
  ([#321](https://github.com/CS-SI/eodag-labextension/pull/321),
  [`c6c48a9`](https://github.com/CS-SI/eodag-labextension/commit/c6c48a9b4ea2f8979233011623c6dc9ddc2ae2d7))

## v5.3.2 (2026-11-24)

### Bug Fixes

- Use standard-library metadata in server handlers
  ([#305](https://github.com/CS-SI/eodag-labextension/pull/305),
  [`a26a45c`](https://github.com/CS-SI/eodag-labextension/commit/a26a45cd804c234afd09f1833b35265a5166dfcb))

- **map**: Apply defaults to partial map settings
  ([#308](https://github.com/CS-SI/eodag-labextension/pull/308),
  [`c67b919`](https://github.com/CS-SI/eodag-labextension/commit/c67b919b31c57c3a1545165bb9e34d409d36be80))

### Build System

- Add python support through 3.15 ([#309](https://github.com/CS-SI/eodag-labextension/pull/309),
  [`60e0cd5`](https://github.com/CS-SI/eodag-labextension/commit/60e0cd5ddeeddc315eac7d14816e52878d80ec54))

- Align yarn tooling and test Jupyterlab version range
  ([#302](https://github.com/CS-SI/eodag-labextension/pull/302),
  [`02e311a`](https://github.com/CS-SI/eodag-labextension/commit/02e311aa5eb7897c529a9727267827e9b58661e9))

- Dropped python 3.9 and development install update
  ([#297](https://github.com/CS-SI/eodag-labextension/pull/297),
  [`6f4494b`](https://github.com/CS-SI/eodag-labextension/commit/6f4494b27136249e691041ad39b8b5fdc8fd659b))

- **deps**: Bump dompurify from 3.4.15 to 3.4.17
  ([#301](https://github.com/CS-SI/eodag-labextension/pull/301),
  [`5da98db`](https://github.com/CS-SI/eodag-labextension/commit/5da98db755145b9fda0cbc2e6eed050767993cf7))

- **deps**: Bump fast-uri from 3.1.8 to 3.1.9
  ([#304](https://github.com/CS-SI/eodag-labextension/pull/304),
  [`437bf5a`](https://github.com/CS-SI/eodag-labextension/commit/437bf5afc85e7ffe7de884975fb7eaf4d11a82a8))

- **deps**: Bump postcss-selector-parser from 6.1.4 to 6.1.5
  ([#303](https://github.com/CS-SI/eodag-labextension/pull/303),
  [`b6aed85`](https://github.com/CS-SI/eodag-labextension/commit/b6aed85339a81e33b927dca423ef5829bc858a41))

- **deps**: Bump shell-quote from 1.10.0 to 1.12.0
  ([#298](https://github.com/CS-SI/eodag-labextension/pull/298),
  [`d39196c`](https://github.com/CS-SI/eodag-labextension/commit/d39196c9135f8e51de48aed0802db232dfc9ccdd))

- **deps**: Bump source-map-js from 1.2.1 to 1.2.2
  ([#299](https://github.com/CS-SI/eodag-labextension/pull/299),
  [`05e8af3`](https://github.com/CS-SI/eodag-labextension/commit/05e8af3f74df6606ef1106646965c3f1d9707f1c))

- **deps**: Patch vulnerable Yarn dependencies
  ([#306](https://github.com/CS-SI/eodag-labextension/pull/306),
  [`84897b5`](https://github.com/CS-SI/eodag-labextension/commit/84897b58eb3ea45e236389e6ae55eee9e6763b37))

## v5.3.1 (2026-09-23)

### Bug Fixes

- Adapt to EODAG v4.8.0 settings ([#289](https://github.com/CS-SI/eodag-labextension/pull/289),
  [`e022ea5`](https://github.com/CS-SI/eodag-labextension/commit/e022ea515f6550e345134ff5ba5306f0571a1793))

- **deps**: Patch dependencies and update tooling
  ([#290](https://github.com/CS-SI/eodag-labextension/pull/290),
  [`b062013`](https://github.com/CS-SI/eodag-labextension/commit/b0620132ede43e4e181999e6a83adf425abfb030))

- **deps**: Upgrade loadash ([#292](https://github.com/CS-SI/eodag-labextension/pull/292),
  [`6e588ff`](https://github.com/CS-SI/eodag-labextension/commit/6e588ff9d2150e55c3f9f3a2de7ef7f49b61e434))

### Build System

- Clean up pyproject ([#293](https://github.com/CS-SI/eodag-labextension/pull/293),
  [`f244546`](https://github.com/CS-SI/eodag-labextension/commit/f244546c90bff608b03dd054b9c93eba2dd34955))

## v5.3.0 (2026-03-16)

### Major changes since last stable minor version ([v5.2.4](#v524-2025-09-26))

#### Refactoring

- Stac formatted properties from eodag v4
  ([#259](https://github.com/CS-SI/eodag-labextension/pull/259),
  [`cf46cc2`](https://github.com/CS-SI/eodag-labextension/commit/cf46cc29ca669f3b6f4893fb9728d841d7bef41b))

- Adapt to eodag collection object ([#260](https://github.com/CS-SI/eodag-labextension/pull/260),
  [`cb73072`](https://github.com/CS-SI/eodag-labextension/commit/cb730729d048fcb7aefd39d7cc5e09e874ed649b))

- Adapt to providers object ([#261](https://github.com/CS-SI/eodag-labextension/pull/261),
  [`2ec134c`](https://github.com/CS-SI/eodag-labextension/commit/2ec134cc014939f2ed816f8f022910b91767db96))

- Adapt to eodag v4 changes ([#266](https://github.com/CS-SI/eodag-labextension/pull/266),
  [`d94d803`](https://github.com/CS-SI/eodag-labextension/commit/d94d8039002dd6d650f8f4a9f6ddeac43795b21a))

### Remaining changes since [v5.3.0a3](#v530a3-2025-12-11)

#### Bug Fixes

- Could not update selected parameter value if default exists
  ([#271](https://github.com/CS-SI/eodag-labextension/pull/271),
  [`e633fca`](https://github.com/CS-SI/eodag-labextension/commit/e633fca1711738f4a07c863552bf8d944ed65a47))

- Queryables request ([#268](https://github.com/CS-SI/eodag-labextension/pull/268),
  [`073693d`](https://github.com/CS-SI/eodag-labextension/commit/073693de605451ba3fce3b01c5bf29ffcdc11a96))

- Reload providers list after configuration changes
  ([#272](https://github.com/CS-SI/eodag-labextension/pull/272),
  [`ceba1c3`](https://github.com/CS-SI/eodag-labextension/commit/ceba1c3d39f3ee466f7c9f915c42c010b089419d))

- Show raw STAC parameters keys in search form
  ([#277](https://github.com/CS-SI/eodag-labextension/pull/277),
  [`13e6f59`](https://github.com/CS-SI/eodag-labextension/commit/13e6f597fe4bb0f21a71d7d7ec08c554e4fdfcf4))

- Single type usage for queryables ([#282](https://github.com/CS-SI/eodag-labextension/pull/282),
  [`ced88f8`](https://github.com/CS-SI/eodag-labextension/commit/ced88f8e9439706720b98ff31327e25e552b56f9))

- Store map settings and apply on new jupyter session
  ([#278](https://github.com/CS-SI/eodag-labextension/pull/278),
  [`a5d88ba`](https://github.com/CS-SI/eodag-labextension/commit/a5d88bae125065f82b94107035bb671bb60cf6ec))

#### Build System

- Move from NotebookApp to ServerApp and py312 support
  ([#283](https://github.com/CS-SI/eodag-labextension/pull/283),
  [`34d0100`](https://github.com/CS-SI/eodag-labextension/commit/34d010088dede89bafe56c75d95753016936ff8b))

- Move to pyproject.toml and use hatchling instead of jupyter-packaging
  ([#284](https://github.com/CS-SI/eodag-labextension/pull/284),
  [`5709a88`](https://github.com/CS-SI/eodag-labextension/commit/5709a88b1bf084e5475347c9ec86e2f8c798559a))

#### Testing

- Use IdentityProvider instead of deprecated get_current_user
  ([#279](https://github.com/CS-SI/eodag-labextension/pull/279),
  [`35cb8f1`](https://github.com/CS-SI/eodag-labextension/commit/35cb8f1939a9f84775924492f0f9d6ffc3b924b1))

### Continuous Integration

- Update deploy github action
  ([#287](https://github.com/CS-SI/eodag-labextension/pull/287))

## v5.3.0a3 (2025-12-11)

### Build System

- Unpin eodag max version ([#264](https://github.com/CS-SI/eodag-labextension/pull/264))

## v5.3.0a2 (2025-11-28)

### Refactoring

- Adapt to providers object ([#261](https://github.com/CS-SI/eodag-labextension/pull/260))

## v5.3.0a1 (2025-11-27)

### Refactoring

- Adapt to eodag collection object ([#260](https://github.com/CS-SI/eodag-labextension/pull/260),
  [`cb73072`](https://github.com/CS-SI/eodag-labextension/commit/cb730729d048fcb7aefd39d7cc5e09e874ed649b))

- Stac formatted properties from eodag v4
  ([#259](https://github.com/CS-SI/eodag-labextension/pull/259),
  [`cf46cc2`](https://github.com/CS-SI/eodag-labextension/commit/cf46cc29ca669f3b6f4893fb9728d841d7bef41b))

## v5.2.4 (2025-09-26)

### Bug Fixes

- **handlers**: Product types filtering
  ([#255](https://github.com/CS-SI/eodag-labextension/pull/255),
  [`059d240`](https://github.com/CS-SI/eodag-labextension/commit/059d24089c4c259434d0373436c65250635a4553))

## v5.2.3 (2025-09-26)

### Bug Fixes

- **handlers**: Utils.dates import ([#253](https://github.com/CS-SI/eodag-labextension/pull/253),
  [`01f0630`](https://github.com/CS-SI/eodag-labextension/commit/01f0630e6239af47b908b83a167ac5c4d5a7b35c))

### Build System

- EODAG minimal version to `3.9.0`

## v5.2.2 (2025-09-17)

### Bug Fixes

- Requests using jupyterlab dedicated API
  ([#251](https://github.com/CS-SI/eodag-labextension/pull/251),
  [`c2384bf`](https://github.com/CS-SI/eodag-labextension/commit/c2384bfd5664e9ddd6e766c1b95f98791a41b6d3))

## v5.2.1 (2025-09-09)

### Bug Fixes

- urllib parse_qs method import ([#249](https://github.com/CS-SI/eodag-labextension/pull/249),
  [`d1968dc`](https://github.com/CS-SI/eodag-labextension/commit/d1968dc76c6f66adc92b67bd7c534065d69358c9))

## v5.2.0 (2025-07-16)

### Features

- **settings**: Search count disabled by default
  ([#247](https://github.com/CS-SI/eodag-labextension/pull/247),
  [`883cb41`](https://github.com/CS-SI/eodag-labextension/commit/883cb41b4f95e11efba7174701f1a9b60554e456))

### Bug Fixes

- **settings**: Info fetch url ([#246](https://github.com/CS-SI/eodag-labextension/pull/246),
  [`87894ab`](https://github.com/CS-SI/eodag-labextension/commit/87894ab85b3c7cf33cd879c33d3a7de2403a59e6))

## v5.1.0 (2025-06-24)

### Features

- **configuration**: Dotenv usage for EODAG conf with environment variables
  ([#212](https://github.com/CS-SI/eodag-labextension/pull/212),
  [`031f6af`](https://github.com/CS-SI/eodag-labextension/commit/031f6af2b2960f47f994163e6f33b43c6ef4c1ac))
- **error messages**: Displays error messages with custom modal layout
  ([#219](https://github.com/CS-SI/eodag-labextension/pull/219),
  [`0013f22`](https://github.com/CS-SI/eodag-labextension/commit/0013f222b37b9865234b79967d015c3d9aecf588))
- **map settings**: Configurable map using environment variables
  ([#206](https://github.com/CS-SI/eodag-labextension/pull/206),
  [`15467c6`](https://github.com/CS-SI/eodag-labextension/commit/15467c68ee402ea65b459513dd098a95860e8a4a)), add map
  settings from API ([#195](https://github.com/CS-SI/eodag-labextension/pull/195),
  [`a6392bb`](https://github.com/CS-SI/eodag-labextension/commit/a6392bb29c3775068a30aec9a7e2758d440a5f33))
- **menuitems**: Add selectable versions for header dropdown
  ([#230](https://github.com/CS-SI/eodag-labextension/pull/230),
  [`51c9ff7`](https://github.com/CS-SI/eodag-labextension/commit/51c9ff7caa32e37988fbedd61c1f9c55d94b0fb6))
- **parameters**: Add custom parameters in more parameters button dropdown
  ([#222](https://github.com/CS-SI/eodag-labextension/pull/222),
  [`1891ca6`](https://github.com/CS-SI/eodag-labextension/commit/1891ca6493a18350b88ccac0a5b5f7a9143326e5))
- **results modal**: Reskin all result modal, and automatically creates a new notebook if none is open when generating
  code ([#207](https://github.com/CS-SI/eodag-labextension/pull/207),
  [`cc4a0eb`](https://github.com/CS-SI/eodag-labextension/commit/cc4a0eb661847c507e01b1dd744cedbc1c731178))

### Bug Fixes

- **code generation**: Insert code on first line ([#235](https://github.com/CS-SI/eodag-labextension/pull/235),
  [`d9881d5`](https://github.com/CS-SI/eodag-labextension/commit/d9881d5589efa8cd555826121c7561bf93bf3a12)), only
  automatically create notebook if user generates code
  ([#229](https://github.com/CS-SI/eodag-labextension/pull/229),
  [`612c1ca`](https://github.com/CS-SI/eodag-labextension/commit/612c1ca8c04d5713993cd988711f22bc0220265c))
- **errors**: Handlers error handling ([#214](https://github.com/CS-SI/eodag-labextension/pull/214),
  [`0858c1d`](https://github.com/CS-SI/eodag-labextension/commit/0858c1de28a5796b5588578550040982c52132c4)), Raise
  error on conflicting ipyleaflet version ([#218](https://github.com/CS-SI/eodag-labextension/pull/218),
  [`bf68052`](https://github.com/CS-SI/eodag-labextension/commit/bf680527b3f6fe217b57a971a26678348d046cd5))
- **preview**: Search page iteration through provider next page
  ([#240](https://github.com/CS-SI/eodag-labextension/pull/240),
  [`edee67e`](https://github.com/CS-SI/eodag-labextension/commit/edee67e6606f6d9d866054487d15fe889fb72d60)), Pagination
  without total count ([#241](https://github.com/CS-SI/eodag-labextension/pull/241),
  [`2964460`](https://github.com/CS-SI/eodag-labextension/commit/2964460d54da91a48a2dcf7b28545f86af528eb2))
- **providers**: Retrieve provider id from alias in ProvidersHandler
  ([#216](https://github.com/CS-SI/eodag-labextension/pull/216),
  [`d6b5a59`](https://github.com/CS-SI/eodag-labextension/commit/d6b5a59c064107e16ce472a0bca4c0bb14895f33))
- **queryables**: Send all param values to backend
  ([#234](https://github.com/CS-SI/eodag-labextension/pull/234),
  [`7c92108`](https://github.com/CS-SI/eodag-labextension/commit/7c92108fcbe6467abe7a9e2037ac9d1a28325f52))
- **search form**: Fix various form issues ([#228](https://github.com/CS-SI/eodag-labextension/pull/228),
  [`e8b0637`](https://github.com/CS-SI/eodag-labextension/commit/e8b063762cdbecd2a2b5ffa4087b2a4f0ae87772))

### Chores

- **search form**: Refactor form component ([#213](https://github.com/CS-SI/eodag-labextension/pull/213),
  [`69553f9`](https://github.com/CS-SI/eodag-labextension/commit/69553f94512121be836998daeccc9e82ce0bf468))

### Documentation

- Update documentation screenshots ([#243](https://github.com/CS-SI/eodag-labextension/pull/243),
  [`1910cb9`](https://github.com/CS-SI/eodag-labextension/commit/1910cb9dfcc11000a8407240382fb649ce1f95be))

## v5.0.0 (2025-05-28)

### Refactoring

- [v5.0.0b1] Jupyterlab v4 upgrade ([#161](https://github.com/CS-SI/eodag-labextension/pull/161),
  [`06bbd4d`](https://github.com/CS-SI/eodag-labextension/commit/06bbd4d7503c331193237e06c0dca03da9ca3d64))
- **handlers**: Do not return unnecessary product types fields
  ([#201](https://github.com/CS-SI/eodag-labextension/pull/201),
  [`d5443fc`](https://github.com/CS-SI/eodag-labextension/commit/d5443fca95650cfe67bba86c2af34cf55509b5cc))

### Features

- **autocomplete**: Add options virtualization on Autocomplete component
  ([#196](https://github.com/CS-SI/eodag-labextension/pull/196),
  [`5c77582`](https://github.com/CS-SI/eodag-labextension/commit/5c7758292961205951be7087bdcc1078a9223241))
- **main form**: Async handlers and loading state that disables the selects when fetchs are loading
  ([#188](https://github.com/CS-SI/eodag-labextension/pull/188),
  [`80420b3`](https://github.com/CS-SI/eodag-labextension/commit/80420b3c7a37a8dffa92e0df686b160b92bccea3))
- **option menu button**: Add menu dropdown to embbed all links & options
  ([#193](https://github.com/CS-SI/eodag-labextension/pull/193),
  [`1c73d23`](https://github.com/CS-SI/eodag-labextension/commit/1c73d2362cae0eeb751fa6270a84e46935ceb04d))
- **user settings**: Add user settings edition menu item button
  ([#194](https://github.com/CS-SI/eodag-labextension/pull/194),
  [`4f44126`](https://github.com/CS-SI/eodag-labextension/commit/4f44126a75f7bd8e54a26c45e3a1de0bd9fe5b14))
- Eodag local conf dir symlink ([#200](https://github.com/CS-SI/eodag-labextension/pull/200),
  [`ee5520f`](https://github.com/CS-SI/eodag-labextension/commit/ee5520ffb48fb2ba346fea5f4f4f71f9b153ff6b))
- Pydantic settings and info handler ([#191](https://github.com/CS-SI/eodag-labextension/pull/191),
  [`d5827ec`](https://github.com/CS-SI/eodag-labextension/commit/d5827ec6287979ea90ee139cd5939e59bca0c505))

### Bug Fixes

- **autocomplete**: Fix double click needed to empty the autocomplete fields
  ([#187](https://github.com/CS-SI/eodag-labextension/pull/187),
  [`23060ea`](https://github.com/CS-SI/eodag-labextension/commit/23060ea112b4bf6fcbd490f815fd22b832824c4e))
- **form**: Resets the optional parameters when an optional parameter is unchecked
  ([#189](https://github.com/CS-SI/eodag-labextension/pull/189),
  [`3ba4d63`](https://github.com/CS-SI/eodag-labextension/commit/3ba4d634945c030c4cae36b6610172be03f812dc))
- **mapExtentComponent**: Map settings through extension settings
  ([#186](https://github.com/CS-SI/eodag-labextension/pull/186),
  [`36ca7a3`](https://github.com/CS-SI/eodag-labextension/commit/36ca7a3dc3b6e61d39c70e7eb676a4a9d75dd9d1))
- **modal**: Fix multiple display bugs in modal
  ([#184](https://github.com/CS-SI/eodag-labextension/pull/184),
  [`9eaf358`](https://github.com/CS-SI/eodag-labextension/commit/9eaf3584461adc6e78f1500d524d2310f74ef376))

### Continuous Integration

- Deploy github action upgrade ([#179](https://github.com/CS-SI/eodag-labextension/pull/179),
  [`a884aff`](https://github.com/CS-SI/eodag-labextension/commit/a884aff138034f94fa617b9e0a4512cb93107f02))

### Documentation

- Changelog typo ([#178](https://github.com/CS-SI/eodag-labextension/pull/178),
  [`9cd8075`](https://github.com/CS-SI/eodag-labextension/commit/9cd80758e9f8fc59bfe23b873f78faa46330ccc1))
- Updated README and CONTRIBUTING ([#203](https://github.com/CS-SI/eodag-labextension/pull/203),
  [`ba05777`](https://github.com/CS-SI/eodag-labextension/commit/ba05777fedd94fd0c62ad26c0fc1cf89bc9c3d09))

### Chores

- **map settings**: Rename title & description
  ([#190](https://github.com/CS-SI/eodag-labextension/pull/190),
  [`a553e74`](https://github.com/CS-SI/eodag-labextension/commit/a553e741ffbd160e38a69e95e2ce35795eae62af))
- Python-semantic-release settings ([#202](https://github.com/CS-SI/eodag-labextension/pull/202),
  [`5ad4801`](https://github.com/CS-SI/eodag-labextension/commit/5ad48016ff73b6d147a605258b0fbe236c0baba1))

## v5.0.0b1 (2025-05-06)

- Jupyterlab v4 upgrade [(#161)](https://github.com/CS-SI/eodag-labextension/pull/161)

## v4.0.0 (2025-04-10)

- **Dynamic search form based on queryables** [(#168)](https://github.com/CS-SI/eodag-labextension/pull/168)
- Search errors handling fix [(#170)](https://github.com/CS-SI/eodag-labextension/pull/170)
- Drop support for Python 3.8 [(#166)](https://github.com/CS-SI/eodag-labextension/pull/166)
- Updates dependencies and developement tools versions [(#163)](https://github.com/CS-SI/eodag-labextension/pull/163)
  [(#169)](https://github.com/CS-SI/eodag-labextension/pull/169)[(#172)](https://github.com/CS-SI/eodag-labextension/pull/172)

## v3.7.0 (2024-10-10)

- [3.7.0b1] Update to `eodag v3` search api [(#153)](https://github.com/CS-SI/eodag-labextension/pull/153)
- [3.7.0b1] Update to `eodag v3` imports [(#148)](https://github.com/CS-SI/eodag-labextension/pull/148)
- [3.7.0b1] `pytest` version pinned [(#150)](https://github.com/CS-SI/eodag-labextension/pull/150)
- [3.7.0b2] pinned `ipyleaflet` [(#155)](https://github.com/CS-SI/eodag-labextension/pull/155)
- **[v3.7.0b1 to v3.7.0]** Updates dependencies and developement tools versions [(#147)](https://github.com/CS-SI/eodag-labextension/pull/147)
  [(#148)](https://github.com/CS-SI/eodag-labextension/pull/148)[(#151)](https://github.com/CS-SI/eodag-labextension/pull/151)
  [(#152)](https://github.com/CS-SI/eodag-labextension/pull/152)[(#158)](https://github.com/CS-SI/eodag-labextension/pull/158)
  [(#159)](https://github.com/CS-SI/eodag-labextension/pull/159)

## v3.7.0b2 (2024-06-26)

- pinned `ipyleaflet` [(#155)](https://github.com/CS-SI/eodag-labextension/pull/155)

## v3.7.0b1 (2024-06-25)

- Update to `eodag v3` search api [(#153)](https://github.com/CS-SI/eodag-labextension/pull/153)
- Update to `eodag v3` imports [(#148)](https://github.com/CS-SI/eodag-labextension/pull/148)
- `pytest` version pinned [(#150)](https://github.com/CS-SI/eodag-labextension/pull/150)
- Updates dependencies and developement tools versions [(#147)](https://github.com/CS-SI/eodag-labextension/pull/147)
  [(#148)](https://github.com/CS-SI/eodag-labextension/pull/148)[(#151)](https://github.com/CS-SI/eodag-labextension/pull/151)
  [(#152)](https://github.com/CS-SI/eodag-labextension/pull/152)

## v3.6.0 (2024-03-04)

- New `reload eodag environment` button [(#139)](https://github.com/CS-SI/eodag-labextension/pull/139)
- Customizable map default settings [(#143)](https://github.com/CS-SI/eodag-labextension/pull/143)
- Handlers patterns fix and code refactoring [(#142)](https://github.com/CS-SI/eodag-labextension/pull/142)[(#144)](https://github.com/CS-SI/eodag-labextension/pull/144)
- Updates dependencies and developement tools versions [(#138)](https://github.com/CS-SI/eodag-labextension/pull/138)

## v3.5.0 (2024-02-08)

- New `provider` filtering [(#127)](https://github.com/CS-SI/eodag-labextension/pull/127)
- New python tests [(#127)](https://github.com/CS-SI/eodag-labextension/pull/127)[(#130)](https://github.com/CS-SI/eodag-labextension/pull/130)
- Product type `title` instead of longer `abstract` displayed in dropdown list tooltip [(#131)](https://github.com/CS-SI/eodag-labextension/pull/131)
- Supported python versions starting from `3.8` to `3.11` [(#132)](https://github.com/CS-SI/eodag-labextension/pull/132)

## v3.4.0 (2023-10-12)

- Updates internal geometry format and removes exposed REST API [(#120)](https://github.com/CS-SI/eodag-labextension/pull/120)
- Fixes issue with DatePicker maximum date [(#122)](https://github.com/CS-SI/eodag-labextension/pull/122)
- Updates pre-commit hooks versions [(#114)](https://github.com/CS-SI/eodag-labextension/pull/114)
- Updates dependencies and developement tools versions [(#115)](https://github.com/CS-SI/eodag-labextension/pull/115)
  [(#117)](https://github.com/CS-SI/eodag-labextension/pull/117)[(#118)](https://github.com/CS-SI/eodag-labextension/pull/118)
  [(#121)](https://github.com/CS-SI/eodag-labextension/pull/121)

## v3.3.1 (2023-02-16)

- Fixes generated code formatting [(#109)](https://github.com/CS-SI/eodag-labextension/pull/109)
- Prevents not-ready kernel error [(#109)](https://github.com/CS-SI/eodag-labextension/pull/109)
- Updates dependencies and developement tools versions [(#111)](https://github.com/CS-SI/eodag-labextension/pull/111)

## v3.3.0 (2023-01-18)

- Layout update and new button to directly generate search code [(#95)](https://github.com/CS-SI/eodag-labextension/pull/95)
- Throws an error message if no notebook is opened to insert code in [(#85)](https://github.com/CS-SI/eodag-labextension/pull/85)
- Guess product type using keywords in search form [(#96)](https://github.com/CS-SI/eodag-labextension/pull/96)[(#100)](https://github.com/CS-SI/eodag-labextension/pull/100)
- Implements a way to disable cloud cover [(#78)](https://github.com/CS-SI/eodag-labextension/pull/78)
- Settings button and replace existing search code option [(#104)](https://github.com/CS-SI/eodag-labextension/pull/104)
- Help for additional parameters and buttons disabled when missing product type [(#102)](https://github.com/CS-SI/eodag-labextension/pull/102)
- Harmonized product highlight between list and map in search overview [(#91)](https://github.com/CS-SI/eodag-labextension/pull/91)
- Restores EODAG serve-rest services (STAC API) through `./eodag` endpoint
  [(#83)](https://github.com/CS-SI/eodag-labextension/pull/83)
- Fixes `cloudCover` usage during search [(#82)](https://github.com/CS-SI/eodag-labextension/pull/82)
- Updates [Contributing guidelines](https://github.com/CS-SI/eodag-labextension/blob/develop/CONTRIBUTING.md)
  [(#79)](https://github.com/CS-SI/eodag-labextension/pull/79)
- Documentation update [(#106)](https://github.com/CS-SI/eodag-labextension/pull/106)
- `eodag` minimal version requirement set to 2.8.0 [(#107)](https://github.com/CS-SI/eodag-labextension/pull/107)
- Updates dependencies and developement tools versions [(#74)](https://github.com/CS-SI/eodag-labextension/pull/74)[(#75)](https://github.com/CS-SI/eodag-labextension/pull/75)[(#80)](https://github.com/CS-SI/eodag-labextension/pull/80)[(#62)](https://github.com/CS-SI/eodag-labextension/pull/62)[(#63)](https://github.com/CS-SI/eodag-labextension/pull/63)[(#64)](https://github.com/CS-SI/eodag-labextension/pull/64)[(#66)](https://github.com/CS-SI/eodag-labextension/pull/66)[(#67)](https://github.com/CS-SI/eodag-labextension/pull/67)[(#76)](https://github.com/CS-SI/eodag-labextension/pull/76)[(#77)](https://github.com/CS-SI/eodag-labextension/pull/77)[(#84)](https://github.com/CS-SI/eodag-labextension/pull/84)[(#99)](https://github.com/CS-SI/eodag-labextension/pull/99)[(#103)](https://github.com/CS-SI/eodag-labextension/pull/103)[(#105)](https://github.com/CS-SI/eodag-labextension/pull/105)

## v3.2.5 (2022-01-07)

- Fixes leaflet container size, fixes #59 [(#60)](https://github.com/CS-SI/eodag-labextension/pull/60)

## v3.2.4 (2021-12-23)

- Fixes unwanted interactions with ipywidget, fixes #56 [(#57)](https://github.com/CS-SI/eodag-labextension/pull/57)

## v3.2.3 (2021-10-07)

- First public release
