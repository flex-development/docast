## docast@1.0.0-beta.7 (2026-12-31)

### ⚠ BREAKING CHANGES

- **docast:** define independent node contracts
- **ecosystem:** `mark` ecosystem update
- comment syntax nodes
- api
- type metadata
- **interfaces:** `CodeSegment`
- **nodes:** `Comment#children`
- **types:** `TagName`
- **types:** `AnyNode`, `AnyParent`, `Child`
- **mixins:** remove `Tag#prefix`
- **nodes:** camelcase node types
- **spec:** rewrite specification
- **nvm:** require `>=16.20.0`

### :package: Build

- [[`c8a7574`](https://github.com/flex-development/docast/commit/c8a7574f6dd37b74eeca4576f8be871cfdc5a34b)] **deps-dev:** Bump @arethetypeswrong/cli from 0.13.10 to 0.14.0 ([#359](https://github.com/flex-development/docast/issues/359))
- [[`6367ddb`](https://github.com/flex-development/docast/commit/6367ddb55ec66138ea6c79737df6344f3f494cce)] **deps-dev:** Bump @arethetypeswrong/cli from 0.13.6 to 0.13.8 ([#334](https://github.com/flex-development/docast/issues/334))
- [[`569493c`](https://github.com/flex-development/docast/commit/569493c17dddb27b89605e8d604421e35120ed2e)] **deps-dev:** Bump @arethetypeswrong/cli from 0.13.8 to 0.13.9 ([#341](https://github.com/flex-development/docast/issues/341))
- [[`41f3740`](https://github.com/flex-development/docast/commit/41f37407e04b2fd4a58d899397df98045f05f9fb)] **deps-dev:** Bump @arethetypeswrong/cli from 0.13.9 to 0.13.10 ([#344](https://github.com/flex-development/docast/issues/344))
- [[`44fc608`](https://github.com/flex-development/docast/commit/44fc608fc73a4658ddaa7a1415328ea4ffaa51a1)] **deps-dev:** Bump @arethetypeswrong/cli from 0.14.0 to 0.14.1 ([#362](https://github.com/flex-development/docast/issues/362))
- [[`4e56092`](https://github.com/flex-development/docast/commit/4e56092fb45b338306c763dba169b75736931a2e)] **deps-dev:** Bump @arethetypeswrong/cli from 0.14.1 to 0.15.0 ([#368](https://github.com/flex-development/docast/issues/368))
- [[`7e0bc1e`](https://github.com/flex-development/docast/commit/7e0bc1ee61911957252c54a3a54c1a21f20a376c)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.0 to 0.15.1 ([#379](https://github.com/flex-development/docast/issues/379))
- [[`55afa87`](https://github.com/flex-development/docast/commit/55afa871a7ecf016197d8ea402b9c36e36e4ed94)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.1 to 0.15.2 ([#389](https://github.com/flex-development/docast/issues/389))
- [[`d76d0f5`](https://github.com/flex-development/docast/commit/d76d0f527ef0a9bb7f27fc35104da9c1cc28ddcc)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.2 to 0.15.3 ([#416](https://github.com/flex-development/docast/issues/416))
- [[`2307204`](https://github.com/flex-development/docast/commit/23072041e777b6f761ba5969cc372152e2668768)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.3 to 0.15.4 ([#591](https://github.com/flex-development/docast/issues/591))
- [[`3d65dc0`](https://github.com/flex-development/docast/commit/3d65dc08ac2b2188cabc986b8d9cf3bf539137c0)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.4 to 0.16.1 ([#620](https://github.com/flex-development/docast/issues/620))
- [[`8a519d5`](https://github.com/flex-development/docast/commit/8a519d5b26644f97cd77645a74d5ed23b1b4bc86)] **deps-dev:** Bump @arethetypeswrong/cli from 0.16.1 to 0.16.2 ([#623](https://github.com/flex-development/docast/issues/623))
- [[`6165818`](https://github.com/flex-development/docast/commit/616581881a05a423f8552974ea29a81858cc459b)] **deps-dev:** Bump @arethetypeswrong/cli from 0.16.2 to 0.16.4 ([#632](https://github.com/flex-development/docast/issues/632))
- [[`8678a83`](https://github.com/flex-development/docast/commit/8678a83db978c1fc53c0ac889431fcdd2286569a)] **deps-dev:** Bump @arethetypeswrong/cli from 0.7.0 to 0.7.1 ([#242](https://github.com/flex-development/docast/issues/242))
- [[`5160615`](https://github.com/flex-development/docast/commit/5160615a0fdd8bc0179660a990675e39a348e99d)] **deps-dev:** Bump @commitlint/cli from 17.4.4 to 17.5.0 ([#74](https://github.com/flex-development/docast/issues/74))
- [[`9ff748c`](https://github.com/flex-development/docast/commit/9ff748c10299183118d667436330330e5ff50c35)] **deps-dev:** Bump @commitlint/cli from 17.5.0 to 17.5.1 ([#85](https://github.com/flex-development/docast/issues/85))
- [[`179401f`](https://github.com/flex-development/docast/commit/179401ff6dc26ae7b6c4b513f97ef44c9ea500f3)] **deps-dev:** Bump @commitlint/cli from 17.5.1 to 17.6.1 ([#121](https://github.com/flex-development/docast/issues/121))
- [[`34750bd`](https://github.com/flex-development/docast/commit/34750bdc27f2b088aad7447dd1dd247a379affed)] **deps-dev:** Bump @commitlint/cli from 17.6.1 to 17.6.3 ([#149](https://github.com/flex-development/docast/issues/149))
- [[`7f72e91`](https://github.com/flex-development/docast/commit/7f72e91adf0935041e11ee4d984003ceb5563f10)] **deps-dev:** Bump @commitlint/cli from 19.2.1 to 19.2.2 in the commitlint group ([#425](https://github.com/flex-development/docast/issues/425))
- [[`145a46e`](https://github.com/flex-development/docast/commit/145a46ebb561755af5161d10186196b0a2584f3f)] **deps-dev:** Bump @commitlint/cli from 19.2.2 to 19.3.0 in the commitlint group ([#435](https://github.com/flex-development/docast/issues/435))
- [[`1adb0da`](https://github.com/flex-development/docast/commit/1adb0da770a7ec802f5d95a063766a31b9ccdc5b)] **deps-dev:** Bump @commitlint/cli from 19.3.0 to 19.4.0 in the commitlint group ([#588](https://github.com/flex-development/docast/issues/588))
- [[`90b4aeb`](https://github.com/flex-development/docast/commit/90b4aebe9e0053a80d69e4c2c97b53d647a03c16)] **deps-dev:** Bump @commitlint/cli from 19.4.0 to 19.4.1 in the commitlint group ([#610](https://github.com/flex-development/docast/issues/610))
- [[`0ed464a`](https://github.com/flex-development/docast/commit/0ed464a8f8e1a11f2a9bcf2209a2992caf93417e)] **deps-dev:** Bump @commitlint/cli from 19.6.1 to 19.7.1 in the commitlint group ([#739](https://github.com/flex-development/docast/issues/739))
- [[`0d74c50`](https://github.com/flex-development/docast/commit/0d74c501784d1b82490c63f8a2c879bce2330a3c)] **deps-dev:** Bump @commitlint/cli from 20.4.1 to 20.4.2 in the commitlint group ([#847](https://github.com/flex-development/docast/issues/847))
- [[`e508b77`](https://github.com/flex-development/docast/commit/e508b77484bd5eecf928133a8f7f66915f028089)] **deps-dev:** Bump @commitlint/cli from 20.5.0 to 20.5.2 in the commitlint group ([#896](https://github.com/flex-development/docast/issues/896))
- [[`3855df4`](https://github.com/flex-development/docast/commit/3855df4ad09d0bc1e39e9ec5fef91c5a952af0b8)] **deps-dev:** Bump @commitlint/cli from 20.5.2 to 20.5.3 in the commitlint group ([#898](https://github.com/flex-development/docast/issues/898))
- [[`df1a6fe`](https://github.com/flex-development/docast/commit/df1a6fe848cc2445d8893345eb3465a6e00dd9fa)] **deps-dev:** Bump @commitlint/types from 20.5.0 to 21.2.3 in the commitlint group across 1 directory ([#922](https://github.com/flex-development/docast/issues/922))
- [[`2aa4dcb`](https://github.com/flex-development/docast/commit/2aa4dcb7da8757198170f58c1a069fb4c57c7fa2)] **deps-dev:** Bump @flex-development/decorator-regex from 1.0.0 to 2.0.0 ([#238](https://github.com/flex-development/docast/issues/238))
- [[`51d5da0`](https://github.com/flex-development/docast/commit/51d5da0e9e48efe520907d7c82cfa7e40c2b4846)] **deps-dev:** Bump @flex-development/esm-types from 1.0.0 to 2.0.0 ([#226](https://github.com/flex-development/docast/issues/226))
- [[`48c06e5`](https://github.com/flex-development/docast/commit/48c06e5af03f64ecafe7b0aa1fb8abcca94b5104)] **deps-dev:** Bump @flex-development/mkbuild from 1.0.0-alpha.20 to 1.0.0-alpha.21 ([#254](https://github.com/flex-development/docast/issues/254))
- [[`303b262`](https://github.com/flex-development/docast/commit/303b262a9e410a2952ca7a032ea1b7e3444051b9)] **deps-dev:** Bump @flex-development/mkbuild from 1.0.0-alpha.21 to 1.0.0-alpha.23 ([#288](https://github.com/flex-development/docast/issues/288))
- [[`70ed153`](https://github.com/flex-development/docast/commit/70ed1534dc73c95fd3043f9bc0a050f1639a12ad)] **deps-dev:** Bump @flex-development/mlly from 1.0.0-alpha.15 to 1.0.0-alpha.16 ([#243](https://github.com/flex-development/docast/issues/243))
- [[`fb6899c`](https://github.com/flex-development/docast/commit/fb6899cd68fd06788b2defa7d03686adc4d934b1)] **deps-dev:** Bump @flex-development/mlly from 1.0.0-alpha.16 to 1.0.0-alpha.17 ([#256](https://github.com/flex-development/docast/issues/256))
- [[`0915655`](https://github.com/flex-development/docast/commit/09156552cffd44dcd80c236d59364617e126c76a)] **deps-dev:** Bump @flex-development/pathe from 1.0.3 to 2.0.0 ([#234](https://github.com/flex-development/docast/issues/234))
- [[`edd33c2`](https://github.com/flex-development/docast/commit/edd33c2f5035d8d66cf2d83555161edce7d07a9f)] **deps-dev:** bump @flex-development/pathe from 2.0.0 to 3.0.0 in the flex-development group ([#647](https://github.com/flex-development/docast/issues/647))
- [[`49a3043`](https://github.com/flex-development/docast/commit/49a30433732f7ee87dd1f98bc0c15c567df0c546)] **deps-dev:** Bump @flex-development/tsconfig-utils from 1.1.2 to 2.0.0 ([#250](https://github.com/flex-development/docast/issues/250))
- [[`34b141f`](https://github.com/flex-development/docast/commit/34b141f5d588fad3ef247f71fa6064a87b07d8ea)] **deps-dev:** Bump @flex-development/tsconfig-utils from 2.0.0 to 2.0.1 ([#255](https://github.com/flex-development/docast/issues/255))
- [[`24db841`](https://github.com/flex-development/docast/commit/24db84121ccd464f73e31942fdbc209d3d7a2ec3)] **deps-dev:** Bump @flex-development/tsconfig-utils from 2.0.1 to 2.0.2 ([#269](https://github.com/flex-development/docast/issues/269))
- [[`7dfcfaa`](https://github.com/flex-development/docast/commit/7dfcfaab6326411e87a32c6a6e85443ae73b914e)] **deps-dev:** Bump @graphql-eslint/eslint-plugin from 3.16.1 to 3.16.2 ([#75](https://github.com/flex-development/docast/issues/75))
- [[`63ad983`](https://github.com/flex-development/docast/commit/63ad98314095368906bdcd66bdff6fcb2f90d229)] **deps-dev:** Bump @graphql-eslint/eslint-plugin from 3.16.2 to 3.17.0 ([#82](https://github.com/flex-development/docast/issues/82))
- [[`9d0ee54`](https://github.com/flex-development/docast/commit/9d0ee546bb5b7af190b044b036401ebb199c6a70)] **deps-dev:** Bump @graphql-eslint/eslint-plugin from 3.17.0 to 3.18.0 ([#89](https://github.com/flex-development/docast/issues/89))
- [[`1eb9e94`](https://github.com/flex-development/docast/commit/1eb9e94c94701d9827da3faa2821902116f5022a)] **deps-dev:** Bump @graphql-eslint/eslint-plugin from 3.18.0 to 3.19.1 ([#187](https://github.com/flex-development/docast/issues/187))
- [[`befe7cf`](https://github.com/flex-development/docast/commit/befe7cf3f4caeb6ceb002aaaf67829b36e4999e2)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.13.0 to 3.0.0 ([#734](https://github.com/flex-development/docast/issues/734))
- [[`c65b4f1`](https://github.com/flex-development/docast/commit/c65b4f124689b62543615a432380a86c46cbc00a)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.3.0 to 2.4.0 ([#568](https://github.com/flex-development/docast/issues/568))
- [[`fae65b0`](https://github.com/flex-development/docast/commit/fae65b0f231945572cb75988fac5f1cd7549fc56)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.4.0 to 2.6.1 ([#579](https://github.com/flex-development/docast/issues/579))
- [[`21c5be8`](https://github.com/flex-development/docast/commit/21c5be8274f04c9e6547039fadfeca1411a9c3d0)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.6.1 to 2.6.2 ([#592](https://github.com/flex-development/docast/issues/592))
- [[`94350bb`](https://github.com/flex-development/docast/commit/94350bb9f7d4d8a70f47e4677d6f955a292aab18)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.6.2 to 2.6.4 ([#600](https://github.com/flex-development/docast/issues/600))
- [[`7679a96`](https://github.com/flex-development/docast/commit/7679a96cf31b541c1c285c05a2dc85f7dbf9e66e)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.6.4 to 2.7.1 ([#611](https://github.com/flex-development/docast/issues/611))
- [[`c8d216e`](https://github.com/flex-development/docast/commit/c8d216e83049dc52d3771eab924104a0068bfa9f)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.7.1 to 2.7.2 ([#614](https://github.com/flex-development/docast/issues/614))
- [[`b2d301a`](https://github.com/flex-development/docast/commit/b2d301a7265328639f20f264eca60483ee1ba979)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.7.2 to 2.8.0 ([#622](https://github.com/flex-development/docast/issues/622))
- [[`6eee6f2`](https://github.com/flex-development/docast/commit/6eee6f2907c8b2ccb69030278e4e3cd285a88db2)] **deps-dev:** bump @stylistic/eslint-plugin from 2.8.0 to 2.9.0 ([#654](https://github.com/flex-development/docast/issues/654))
- [[`fed3d0a`](https://github.com/flex-development/docast/commit/fed3d0a7118859858c0f0c69fb2abe8543b46cfd)] **deps-dev:** bump @stylistic/eslint-plugin from 2.9.0 to 2.10.1 ([#690](https://github.com/flex-development/docast/issues/690))
- [[`9837e14`](https://github.com/flex-development/docast/commit/9837e1410b3f8bd6a1f56b3bfc19524463cc43c1)] **deps-dev:** Bump @stylistic/eslint-plugin from 3.0.0 to 3.0.1 ([#737](https://github.com/flex-development/docast/issues/737))
- [[`a3182d6`](https://github.com/flex-development/docast/commit/a3182d67531f7152525a4c1798b6677be7346f23)] **deps-dev:** Bump @stylistic/eslint-plugin from 3.0.1 to 3.1.0 ([#750](https://github.com/flex-development/docast/issues/750))
- [[`4cd50b0`](https://github.com/flex-development/docast/commit/4cd50b05c4e0b2100bfdce63ac020ad9cdfab46a)] **deps-dev:** Bump @stylistic/eslint-plugin from 3.1.0 to 4.0.1 ([#759](https://github.com/flex-development/docast/issues/759))
- [[`547ad42`](https://github.com/flex-development/docast/commit/547ad423bc019645bc574062abf521dce92c1328)] **deps-dev:** bump @types/node from 20.11.14 to 20.11.19
- [[`d4ff078`](https://github.com/flex-development/docast/commit/d4ff078bf886e4a5e3d7af96901faf3c451e2f92)] **deps-dev:** bump @types/unist from 2.0.6 to 3.0.0
- [[`427fb01`](https://github.com/flex-development/docast/commit/427fb01cbe6a1d05d1ef3764c95bd7191e261454)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.54.0 to 5.54.1 ([#29](https://github.com/flex-development/docast/issues/29))
- [[`54ab884`](https://github.com/flex-development/docast/commit/54ab88462530b6f8e44c375203619ab4a37f6007)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.54.1 to 5.55.0 ([#46](https://github.com/flex-development/docast/issues/46))
- [[`df24464`](https://github.com/flex-development/docast/commit/df24464b93c2d965743700a5b378f41209ee6272)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.55.0 to 5.56.0 ([#64](https://github.com/flex-development/docast/issues/64))
- [[`1d40f9e`](https://github.com/flex-development/docast/commit/1d40f9e3792d57d5cc38fab7aea2b0961e8851e4)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.56.0 to 5.57.0 ([#84](https://github.com/flex-development/docast/issues/84))
- [[`e273e6f`](https://github.com/flex-development/docast/commit/e273e6fe03c43c108354020632884367a2fb8f09)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.58.0 to 5.59.0 ([#125](https://github.com/flex-development/docast/issues/125))
- [[`203087f`](https://github.com/flex-development/docast/commit/203087f7f71595e0810e127f6d49bb1d37dc4bc1)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.59.0 to 5.59.1 ([#140](https://github.com/flex-development/docast/issues/140))
- [[`9774afc`](https://github.com/flex-development/docast/commit/9774afc9f26df59935b8720bc2b5783108626ea0)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.59.1 to 5.59.2 ([#144](https://github.com/flex-development/docast/issues/144))
- [[`7527b8f`](https://github.com/flex-development/docast/commit/7527b8f82d3a45a14c4e176c3c1be8768ba1cefb)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.59.2 to 5.59.5 ([#162](https://github.com/flex-development/docast/issues/162))
- [[`65667fb`](https://github.com/flex-development/docast/commit/65667fbbdefe0b40586d91f5a4ceea19c86eb6e5)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.59.5 to 5.59.6 ([#172](https://github.com/flex-development/docast/issues/172))
- [[`02bd223`](https://github.com/flex-development/docast/commit/02bd2239d0c1e5afbb46b7e8ba6e4ed6a8766c4b)] **deps-dev:** Bump @typescript-eslint/parser from 5.54.0 to 5.54.1 ([#31](https://github.com/flex-development/docast/issues/31))
- [[`268457e`](https://github.com/flex-development/docast/commit/268457e3a834ca2e7481b2da29d49369685861d0)] **deps-dev:** Bump @typescript-eslint/parser from 5.54.1 to 5.55.0 ([#49](https://github.com/flex-development/docast/issues/49))
- [[`a9bb8cd`](https://github.com/flex-development/docast/commit/a9bb8cd71bdc23a3190f8e260df6eeeb1dc0a62e)] **deps-dev:** Bump @typescript-eslint/parser from 5.55.0 to 5.56.0 ([#68](https://github.com/flex-development/docast/issues/68))
- [[`2d91cc1`](https://github.com/flex-development/docast/commit/2d91cc1374ffd1bfa2b2eb2ed5af3b4bc46720b5)] **deps-dev:** Bump @typescript-eslint/parser from 5.56.0 to 5.57.0 ([#87](https://github.com/flex-development/docast/issues/87))
- [[`edb2e03`](https://github.com/flex-development/docast/commit/edb2e038d996e7e62be596b65cc564f3cdbbd215)] **deps-dev:** Bump @typescript-eslint/parser from 5.58.0 to 5.59.0 ([#127](https://github.com/flex-development/docast/issues/127))
- [[`93db41b`](https://github.com/flex-development/docast/commit/93db41bdfdc7f31086fafa37e399aae45d83fe1f)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.0 to 5.59.1 ([#138](https://github.com/flex-development/docast/issues/138))
- [[`07398c1`](https://github.com/flex-development/docast/commit/07398c15c1840ce04bb42bd5484585903efab3d9)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.1 to 5.59.2 ([#143](https://github.com/flex-development/docast/issues/143))
- [[`e41eacc`](https://github.com/flex-development/docast/commit/e41eacccbf8ef3efa0b8723551b762b31a9bdcce)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.2 to 5.59.5 ([#161](https://github.com/flex-development/docast/issues/161))
- [[`1d3be84`](https://github.com/flex-development/docast/commit/1d3be848c159a5f6623734b1c662a6c90fda1c2d)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.5 to 5.59.6 ([#169](https://github.com/flex-development/docast/issues/169))
- [[`53af57f`](https://github.com/flex-development/docast/commit/53af57fd4fcee9480323327c8cec842a77d1db64)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.6 to 5.59.8 ([#186](https://github.com/flex-development/docast/issues/186))
- [[`30ff3d3`](https://github.com/flex-development/docast/commit/30ff3d34cdaf222981bbde458c5c556466e1add1)] **deps-dev:** Bump @vitest/coverage-c8 from 0.29.2 to 0.29.3 ([#53](https://github.com/flex-development/docast/issues/53))
- [[`0b9244a`](https://github.com/flex-development/docast/commit/0b9244a9d71cab0d4514b88651a9e572892f054e)] **deps-dev:** Bump @vitest/coverage-c8 from 0.29.3 to 0.29.7 ([#66](https://github.com/flex-development/docast/issues/66))
- [[`9cf4ac9`](https://github.com/flex-development/docast/commit/9cf4ac91bcd9f7fcad16b484163d9e41f6f4d738)] **deps-dev:** Bump @vitest/coverage-c8 from 0.29.7 to 0.29.8 ([#93](https://github.com/flex-development/docast/issues/93))
- [[`10d6043`](https://github.com/flex-development/docast/commit/10d60432d3930a47ccb759909042e32588ce8e76)] **deps-dev:** Bump @vitest/coverage-c8 from 0.30.0 to 0.30.1 ([#117](https://github.com/flex-development/docast/issues/117))
- [[`51012a5`](https://github.com/flex-development/docast/commit/51012a548a88636aa977191c01de92e261d917d7)] **deps-dev:** Bump @vitest/coverage-c8 from 0.30.1 to 0.31.0 ([#147](https://github.com/flex-development/docast/issues/147))
- [[`bbe9197`](https://github.com/flex-development/docast/commit/bbe91970cec8b9b0eaff0d86a747069730b0e155)] **deps-dev:** Bump @vitest/coverage-c8 from 0.31.0 to 0.31.1 ([#175](https://github.com/flex-development/docast/issues/175))
- [[`7b1e6e5`](https://github.com/flex-development/docast/commit/7b1e6e5d6c2718414049f6fa2af5480410da81b0)] **deps-dev:** Bump @vitest/ui from 0.29.2 to 0.29.3 ([#51](https://github.com/flex-development/docast/issues/51))
- [[`9cb7431`](https://github.com/flex-development/docast/commit/9cb7431fd0422797dd6c369274214307f4029969)] **deps-dev:** Bump @vitest/ui from 0.29.3 to 0.29.7 ([#67](https://github.com/flex-development/docast/issues/67))
- [[`ecae190`](https://github.com/flex-development/docast/commit/ecae190937d69689ee8886eceb106e5a51813980)] **deps-dev:** Bump @vitest/ui from 0.29.7 to 0.29.8 ([#92](https://github.com/flex-development/docast/issues/92))
- [[`2a99a74`](https://github.com/flex-development/docast/commit/2a99a7482bca7fb2f3224ff6d4d0210da94a7fd5)] **deps-dev:** Bump @vitest/ui from 0.30.0 to 0.30.1 ([#116](https://github.com/flex-development/docast/issues/116))
- [[`e20635b`](https://github.com/flex-development/docast/commit/e20635b9170ae33cdc82d81fc17ab860e57bf1a9)] **deps-dev:** Bump @vitest/ui from 0.30.1 to 0.31.0 ([#148](https://github.com/flex-development/docast/issues/148))
- [[`98bcff5`](https://github.com/flex-development/docast/commit/98bcff574c47c1ff8eeea2ae53c9c16880a78b3b)] **deps-dev:** Bump @vitest/ui from 0.31.0 to 0.31.1 ([#176](https://github.com/flex-development/docast/issues/176))
- [[`c472e81`](https://github.com/flex-development/docast/commit/c472e813b8a878541f0c4fca8f383120b8dabed9)] **deps-dev:** Bump chai from 4.3.7 to 4.3.8 ([#293](https://github.com/flex-development/docast/issues/293))
- [[`812541f`](https://github.com/flex-development/docast/commit/812541f0d42a5365bc351ad9390b6e648f8a717d)] **deps-dev:** Bump cspell from 6.27.0 to 6.28.0 ([#24](https://github.com/flex-development/docast/issues/24))
- [[`e444187`](https://github.com/flex-development/docast/commit/e444187f1afdd71400bbcce9f3ebc326120d607a)] **deps-dev:** Bump cspell from 6.28.0 to 6.29.3 ([#45](https://github.com/flex-development/docast/issues/45))
- [[`bc6372c`](https://github.com/flex-development/docast/commit/bc6372c444f9c12881fe1c9d8377a34d4d467652)] **deps-dev:** Bump cspell from 6.29.3 to 6.30.0 ([#59](https://github.com/flex-development/docast/issues/59))
- [[`7aec6fb`](https://github.com/flex-development/docast/commit/7aec6fba1e9d7243873ea718a86738cc7010f1e1)] **deps-dev:** Bump cspell from 6.30.0 to 6.30.2 ([#63](https://github.com/flex-development/docast/issues/63))
- [[`c104aa6`](https://github.com/flex-development/docast/commit/c104aa6e5c0b480b7bf52c51f320a04ee82fe1b9)] **deps-dev:** Bump cspell from 6.30.2 to 6.31.1 ([#80](https://github.com/flex-development/docast/issues/80))
- [[`6669e10`](https://github.com/flex-development/docast/commit/6669e10ca7e4425b3ed4ad7003507fd112bffdb8)] **deps-dev:** Bump cspell from 6.31.2 to 6.31.3 ([#253](https://github.com/flex-development/docast/issues/253))
- [[`e4e0ff6`](https://github.com/flex-development/docast/commit/e4e0ff692bb4a0db3990a1a9a544c8f1dc443a9e)] **deps-dev:** Bump cspell from 8.10.4 to 8.11.0 ([#546](https://github.com/flex-development/docast/issues/546))
- [[`c4fe186`](https://github.com/flex-development/docast/commit/c4fe186baa7ceabc50d96bd60dd92cc93f188246)] **deps-dev:** Bump cspell from 8.11.0 to 8.12.1 ([#556](https://github.com/flex-development/docast/issues/556))
- [[`7c7977e`](https://github.com/flex-development/docast/commit/7c7977e3229acb2f1552d5f2ecd175df824fc183)] **deps-dev:** Bump cspell from 8.12.1 to 8.13.1 ([#578](https://github.com/flex-development/docast/issues/578))
- [[`2d2c049`](https://github.com/flex-development/docast/commit/2d2c049455bf201164448149b90ea0f44810d272)] **deps-dev:** Bump cspell from 8.13.1 to 8.13.2 ([#589](https://github.com/flex-development/docast/issues/589))
- [[`a45ae11`](https://github.com/flex-development/docast/commit/a45ae112289b1823c43026e0138533e0877868b5)] **deps-dev:** Bump cspell from 8.13.2 to 8.13.3 ([#596](https://github.com/flex-development/docast/issues/596))
- [[`68fbf22`](https://github.com/flex-development/docast/commit/68fbf22eadf5273590513067e103c24c2533c508)] **deps-dev:** Bump cspell from 8.13.3 to 8.14.1 ([#601](https://github.com/flex-development/docast/issues/601))
- [[`5df4e78`](https://github.com/flex-development/docast/commit/5df4e789e437d80c7b7611d5971a337fb4418c8d)] **deps-dev:** Bump cspell from 8.14.1 to 8.14.2 ([#604](https://github.com/flex-development/docast/issues/604))
- [[`3c42fa3`](https://github.com/flex-development/docast/commit/3c42fa3fc86e22d052816b354879a5333337b013)] **deps-dev:** Bump cspell from 8.14.2 to 8.14.4 ([#635](https://github.com/flex-development/docast/issues/635))
- [[`94b91bd`](https://github.com/flex-development/docast/commit/94b91bd0dc5beb9f64c9af4e7760d49754b68bed)] **deps-dev:** bump cspell from 8.14.4 to 8.15.0 ([#665](https://github.com/flex-development/docast/issues/665))
- [[`33f43d2`](https://github.com/flex-development/docast/commit/33f43d20ee62fc8ce9b11f4ed6b644159c1a116a)] **deps-dev:** bump cspell from 8.15.0 to 8.15.2 ([#667](https://github.com/flex-development/docast/issues/667))
- [[`cb838b3`](https://github.com/flex-development/docast/commit/cb838b30259a11bab4a7b03963dee7e836031e9b)] **deps-dev:** bump cspell from 8.15.2 to 8.15.3 ([#671](https://github.com/flex-development/docast/issues/671))
- [[`755ad3d`](https://github.com/flex-development/docast/commit/755ad3d5cb790415b033affd1070db440717ca6d)] **deps-dev:** bump cspell from 8.15.3 to 8.15.4 ([#673](https://github.com/flex-development/docast/issues/673))
- [[`1f74827`](https://github.com/flex-development/docast/commit/1f74827e5d4975bbe4ba1da3b4e98fa865bdd006)] **deps-dev:** bump cspell from 8.15.4 to 8.15.5 ([#689](https://github.com/flex-development/docast/issues/689))
- [[`76bfce4`](https://github.com/flex-development/docast/commit/76bfce4bac7fb5427f4550e55822eb275dac9718)] **deps-dev:** bump cspell from 8.15.5 to 8.15.7 ([#692](https://github.com/flex-development/docast/issues/692))
- [[`453c43e`](https://github.com/flex-development/docast/commit/453c43e24b9821d9d02ec4f8e16d6e0152f9c6fd)] **deps-dev:** bump cspell from 8.15.7 to 8.16.0 ([#696](https://github.com/flex-development/docast/issues/696))
- [[`1221684`](https://github.com/flex-development/docast/commit/1221684f774a16614b0ca9e99ae5f183995d536b)] **deps-dev:** Bump cspell from 8.17.2 to 8.17.3 ([#736](https://github.com/flex-development/docast/issues/736))
- [[`b78a0bb`](https://github.com/flex-development/docast/commit/b78a0bb3b8885b5d896f999fa54a575712c798bf)] **deps-dev:** Bump cspell from 8.3.2 to 8.4.1 ([#356](https://github.com/flex-development/docast/issues/356))
- [[`be2f72e`](https://github.com/flex-development/docast/commit/be2f72e1042fe475c58b2ff0aa58ae5f89142515)] **deps-dev:** Bump cspell from 8.4.1 to 8.5.0 ([#371](https://github.com/flex-development/docast/issues/371))
- [[`d87fe90`](https://github.com/flex-development/docast/commit/d87fe909a948bbeb3894eda37ee6fb3868daac58)] **deps-dev:** Bump cspell from 8.5.0 to 8.6.0 ([#375](https://github.com/flex-development/docast/issues/375))
- [[`9cf8bde`](https://github.com/flex-development/docast/commit/9cf8bde70e28548b072be34fd2b9d8eff0339ddb)] **deps-dev:** Bump cspell from 8.6.0 to 8.6.1 ([#400](https://github.com/flex-development/docast/issues/400))
- [[`7c106f0`](https://github.com/flex-development/docast/commit/7c106f0b85a7766fc6f60440ec5c5569d03397af)] **deps-dev:** Bump cspell from 8.6.1 to 8.7.0 ([#420](https://github.com/flex-development/docast/issues/420))
- [[`681c0e6`](https://github.com/flex-development/docast/commit/681c0e6bbfcf8f2fd08e24259c540679cd0e4a32)] **deps-dev:** Bump cspell from 8.7.0 to 8.8.0 ([#452](https://github.com/flex-development/docast/issues/452))
- [[`6134875`](https://github.com/flex-development/docast/commit/6134875b83f5a53f02e7303f86a81fcb817abeb7)] **deps-dev:** Bump cspell from 8.8.0 to 8.8.1 ([#459](https://github.com/flex-development/docast/issues/459))
- [[`59fc655`](https://github.com/flex-development/docast/commit/59fc65571be013e9843778e8cc54bfa057c04526)] **deps-dev:** Bump cspell from 8.8.1 to 8.8.2 ([#469](https://github.com/flex-development/docast/issues/469))
- [[`65f3bad`](https://github.com/flex-development/docast/commit/65f3bad9651b22bffabd82dddf5e0db50776fff1)] **deps-dev:** Bump cspell from 8.8.2 to 8.8.3 ([#471](https://github.com/flex-development/docast/issues/471))
- [[`d5eac74`](https://github.com/flex-development/docast/commit/d5eac749347edfd91e5d079f9d5b047e53fb50c5)] **deps-dev:** Bump cspell from 8.8.3 to 8.8.4 ([#487](https://github.com/flex-development/docast/issues/487))
- [[`cfaea84`](https://github.com/flex-development/docast/commit/cfaea846c341d250ca0e77bd0dc53e08fb8de274)] **deps-dev:** Bump cspell from 8.8.4 to 8.9.0 ([#508](https://github.com/flex-development/docast/issues/508))
- [[`b568d46`](https://github.com/flex-development/docast/commit/b568d4672329f9eb1cf122e21a1660affffce958)] **deps-dev:** Bump cspell from 8.9.0 to 8.9.1 ([#510](https://github.com/flex-development/docast/issues/510))
- [[`0041837`](https://github.com/flex-development/docast/commit/0041837163b74d210b312063b6f8d2d31e0cf2cd)] **deps-dev:** bump cspell from 8.9.1 to 8.10.4
- [[`7cd4017`](https://github.com/flex-development/docast/commit/7cd401776fdc857c15d28706377a70ffa960d1be)] **deps-dev:** Bump cspell from 9.6.4 to 9.7.0 ([#851](https://github.com/flex-development/docast/issues/851))
- [[`cf39fde`](https://github.com/flex-development/docast/commit/cf39fde5bf3ddc027867a8e6a7228cfe3aeb4131)] **deps-dev:** Bump cspell from 9.7.0 to 10.0.0 ([#882](https://github.com/flex-development/docast/issues/882))
- [[`1991e34`](https://github.com/flex-development/docast/commit/1991e341902e89b98b4fc42ee5428df720f01489)] **deps-dev:** Bump debug from 4.3.4 to 4.3.5 ([#482](https://github.com/flex-development/docast/issues/482))
- [[`75ab303`](https://github.com/flex-development/docast/commit/75ab3033509c01f62baf7f51eb74d2565b476fc0)] **deps-dev:** Bump debug from 4.3.5 to 4.3.6 ([#570](https://github.com/flex-development/docast/issues/570))
- [[`00a3372`](https://github.com/flex-development/docast/commit/00a33728e78ae1c0451b0c6f1496ff51b9d7395f)] **deps-dev:** Bump debug from 4.3.6 to 4.3.7 ([#618](https://github.com/flex-development/docast/issues/618))
- [[`aff5db0`](https://github.com/flex-development/docast/commit/aff5db08176ad097591f4addc41411be6460a918)] **deps-dev:** Bump dprint from 0.45.0 to 0.45.1 ([#414](https://github.com/flex-development/docast/issues/414))
- [[`6ee82cb`](https://github.com/flex-development/docast/commit/6ee82cbd7ee4de641ca4425f1fdcd61074d51d30)] **deps-dev:** Bump dprint from 0.45.1 to 0.46.1 ([#475](https://github.com/flex-development/docast/issues/475))
- [[`e72c97d`](https://github.com/flex-development/docast/commit/e72c97dec391e35f6629073a58ebe195ab6b272b)] **deps-dev:** Bump dprint from 0.46.1 to 0.46.2 ([#492](https://github.com/flex-development/docast/issues/492))
- [[`8d2e16d`](https://github.com/flex-development/docast/commit/8d2e16d27c0387a5b6f4a1a56e9ac950e3d29c67)] **deps-dev:** Bump dprint from 0.46.2 to 0.46.3 ([#507](https://github.com/flex-development/docast/issues/507))
- [[`d18f0cc`](https://github.com/flex-development/docast/commit/d18f0cc464091b70e895e6d870863aae0e171b00)] **deps-dev:** Bump dprint from 0.46.3 to 0.47.0 ([#520](https://github.com/flex-development/docast/issues/520))
- [[`749d48a`](https://github.com/flex-development/docast/commit/749d48af8227151268a29baf17c86a4ec938e789)] **deps-dev:** bump dprint from 0.47.0 to 0.47.2
- [[`54c7cf5`](https://github.com/flex-development/docast/commit/54c7cf5cb9285d7cab99357140a980f4b7adb8db)] **deps-dev:** bump dprint from 0.47.2 to 0.47.4 ([#676](https://github.com/flex-development/docast/issues/676))
- [[`7d80880`](https://github.com/flex-development/docast/commit/7d80880ebd345e4f9d89d073a4cbdc7ed27ecaa7)] **deps-dev:** bump dprint from 0.47.4 to 0.47.5 ([#683](https://github.com/flex-development/docast/issues/683))
- [[`e231589`](https://github.com/flex-development/docast/commit/e231589bdb708fc7e9062b0487a6f275af43da4c)] **deps-dev:** Bump dprint from 0.48.0 to 0.49.0 ([#740](https://github.com/flex-development/docast/issues/740))
- [[`77529d3`](https://github.com/flex-development/docast/commit/77529d369acc6c77281c7dfec208bb952f4ff199)] **deps-dev:** Bump dprint from 0.51.1 to 0.52.0 ([#853](https://github.com/flex-development/docast/issues/853))
- [[`2f32dda`](https://github.com/flex-development/docast/commit/2f32dda336dac6587fd1ace56ab8dfbce0289a93)] **deps-dev:** Bump dprint from 0.52.0 to 0.53.0 ([#868](https://github.com/flex-development/docast/issues/868))
- [[`8c7955c`](https://github.com/flex-development/docast/commit/8c7955c8474003e2f61cddac06ddcd04b39a6732)] **deps-dev:** Bump dprint from 0.53.0 to 0.53.1 ([#877](https://github.com/flex-development/docast/issues/877))
- [[`b880429`](https://github.com/flex-development/docast/commit/b8804292034c7c60848f3508e2c123ac1ac75d7b)] **deps-dev:** Bump dprint from 0.53.1 to 0.53.2 ([#879](https://github.com/flex-development/docast/issues/879))
- [[`d2ab0c9`](https://github.com/flex-development/docast/commit/d2ab0c94066bd38a265813ecfb1a02839a2a3087)] **deps-dev:** Bump dprint from 0.53.2 to 0.54.0 ([#887](https://github.com/flex-development/docast/issues/887))
- [[`ee0425a`](https://github.com/flex-development/docast/commit/ee0425aab041ebe043a00b7b0fd0594e7d3b22ec)] **deps-dev:** Bump dprint from 0.61.1 to 0.62.0 ([#936](https://github.com/flex-development/docast/issues/936))
- [[`ee65e4c`](https://github.com/flex-development/docast/commit/ee65e4c7e4e73b70174752f11b678d2f34a940cd)] **deps-dev:** bump dprint from 0.62.0 to 0.63.0
- [[`ff93ec8`](https://github.com/flex-development/docast/commit/ff93ec8406cf38117b3e8d364da218f160a67145)] **deps-dev:** Bump dprint from 0.64.0 to 0.64.3 ([#954](https://github.com/flex-development/docast/issues/954))
- [[`60c3bf1`](https://github.com/flex-development/docast/commit/60c3bf17d972dd089dbdab82a7935a0916f755bf)] **deps-dev:** Bump editorconfig from 2.0.0 to 2.0.1 ([#744](https://github.com/flex-development/docast/issues/744))
- [[`60dbd4a`](https://github.com/flex-development/docast/commit/60dbd4a925388e02dc80a41deed66ba2d35f9353)] **deps-dev:** Bump editorconfig from 3.0.1 to 3.0.2 ([#855](https://github.com/flex-development/docast/issues/855))
- [[`4d22e76`](https://github.com/flex-development/docast/commit/4d22e768971c2832afe37e6e30a4638001b0a2a7)] **deps-dev:** Bump esbuild from 0.17.10 to 0.17.11 ([#27](https://github.com/flex-development/docast/issues/27))
- [[`ca220a8`](https://github.com/flex-development/docast/commit/ca220a8b383d80568efd599577123484b80ee666)] **deps-dev:** Bump esbuild from 0.17.11 to 0.17.12 ([#57](https://github.com/flex-development/docast/issues/57))
- [[`0c80595`](https://github.com/flex-development/docast/commit/0c8059541505e254c2256435eb842ae15806dd0c)] **deps-dev:** Bump esbuild from 0.17.12 to 0.17.14 ([#81](https://github.com/flex-development/docast/issues/81))
- [[`9ea211e`](https://github.com/flex-development/docast/commit/9ea211e89bb64dfaf930987e4242bec1ad46d9e9)] **deps-dev:** Bump esbuild from 0.17.14 to 0.17.15 ([#97](https://github.com/flex-development/docast/issues/97))
- [[`228d60e`](https://github.com/flex-development/docast/commit/228d60ed9b4cc234d53809bad61e27ab30c5b58c)] **deps-dev:** Bump esbuild from 0.17.16 to 0.17.17 ([#122](https://github.com/flex-development/docast/issues/122))
- [[`092ff2a`](https://github.com/flex-development/docast/commit/092ff2ad4a08ba2bfd47206e4e7eb26710d9ded4)] **deps-dev:** Bump esbuild from 0.17.17 to 0.17.18 ([#134](https://github.com/flex-development/docast/issues/134))
- [[`61fa81a`](https://github.com/flex-development/docast/commit/61fa81a39e9f607860a4574f24d657e371d5a9af)] **deps-dev:** Bump esbuild from 0.17.18 to 0.17.19 ([#167](https://github.com/flex-development/docast/issues/167))
- [[`0299dfa`](https://github.com/flex-development/docast/commit/0299dfa4356055d21214bf5297074b9e382a00fa)] **deps-dev:** Bump esbuild from 0.18.17 to 0.18.19 ([#246](https://github.com/flex-development/docast/issues/246))
- [[`1a81675`](https://github.com/flex-development/docast/commit/1a81675e2414185ed377356df6b97ba1a9643d37)] **deps-dev:** Bump esbuild from 0.18.19 to 0.18.20 ([#252](https://github.com/flex-development/docast/issues/252))
- [[`f3fa9cd`](https://github.com/flex-development/docast/commit/f3fa9cd839a512cfedb42b5e9f84d5c2625702c5)] **deps-dev:** Bump esbuild from 0.18.20 to 0.19.0 ([#257](https://github.com/flex-development/docast/issues/257))
- [[`40530da`](https://github.com/flex-development/docast/commit/40530daf492273c01b52ea8a681592134c303fb4)] **deps-dev:** Bump esbuild from 0.19.0 to 0.19.2 ([#270](https://github.com/flex-development/docast/issues/270))
- [[`da561af`](https://github.com/flex-development/docast/commit/da561af40576bfd2b31485ee109c8721c6b5064c)] **deps-dev:** Bump esbuild from 0.20.0 to 0.20.1 ([#352](https://github.com/flex-development/docast/issues/352))
- [[`ad7c286`](https://github.com/flex-development/docast/commit/ad7c28633aa96e8b4d68f6c8c6d49dc56be60054)] **deps-dev:** Bump esbuild from 0.20.1 to 0.20.2 ([#385](https://github.com/flex-development/docast/issues/385))
- [[`3f47029`](https://github.com/flex-development/docast/commit/3f470294286e15790d830abb3f1b4dad2bcabff6)] **deps-dev:** Bump esbuild from 0.20.2 to 0.21.0 ([#454](https://github.com/flex-development/docast/issues/454))
- [[`da71c9d`](https://github.com/flex-development/docast/commit/da71c9dd27db66250fe1aa9334f28ed43630fa24)] **deps-dev:** Bump esbuild from 0.21.0 to 0.21.1 ([#456](https://github.com/flex-development/docast/issues/456))
- [[`e24932f`](https://github.com/flex-development/docast/commit/e24932f558621cb4af985f5ecb6fbfd0708c6bd7)] **deps-dev:** Bump esbuild from 0.21.1 to 0.21.2 ([#460](https://github.com/flex-development/docast/issues/460))
- [[`be29c4c`](https://github.com/flex-development/docast/commit/be29c4c24487749d98d3051020d030e2ce93c972)] **deps-dev:** Bump esbuild from 0.21.2 to 0.21.3 ([#463](https://github.com/flex-development/docast/issues/463))
- [[`124f5bc`](https://github.com/flex-development/docast/commit/124f5bc891124b41065c570bb7dabac121242f88)] **deps-dev:** Bump esbuild from 0.21.3 to 0.21.4 ([#478](https://github.com/flex-development/docast/issues/478))
- [[`c9ab958`](https://github.com/flex-development/docast/commit/c9ab95863c80ee1b95f0a03f3b2270204e777b6a)] **deps-dev:** Bump esbuild from 0.21.4 to 0.21.5 ([#493](https://github.com/flex-development/docast/issues/493))
- [[`68462a5`](https://github.com/flex-development/docast/commit/68462a5b4c9a5c8600954b13e6943583111ae6ce)] **deps-dev:** Bump esbuild from 0.21.5 to 0.22.0 ([#518](https://github.com/flex-development/docast/issues/518))
- [[`1e5c67a`](https://github.com/flex-development/docast/commit/1e5c67a9f535d203ef065e47b4258630d3783e46)] **deps-dev:** Bump esbuild from 0.22.0 to 0.23.0 ([#523](https://github.com/flex-development/docast/issues/523))
- [[`acbdd5e`](https://github.com/flex-development/docast/commit/acbdd5e559f35df766b3d8bf21472792cec033aa)] **deps-dev:** Bump esbuild from 0.23.0 to 0.23.1 ([#602](https://github.com/flex-development/docast/issues/602))
- [[`988235b`](https://github.com/flex-development/docast/commit/988235b8e078ba30e1b86a6c321b11df1fb11a4c)] **deps-dev:** Bump esbuild from 0.23.1 to 0.24.0 ([#639](https://github.com/flex-development/docast/issues/639))
- [[`462057f`](https://github.com/flex-development/docast/commit/462057f5f5aaa3b58f550df92be0757793660fd6)] **deps-dev:** Bump eslint from 8.35.0 to 8.36.0 ([#40](https://github.com/flex-development/docast/issues/40))
- [[`6ec0b93`](https://github.com/flex-development/docast/commit/6ec0b930bd74384104bfce4cb40f465712566028)] **deps-dev:** Bump eslint from 8.36.0 to 8.37.0 ([#90](https://github.com/flex-development/docast/issues/90))
- [[`77f16c6`](https://github.com/flex-development/docast/commit/77f16c6b7dd8c293f498b2c576ce61d4a7bafb82)] **deps-dev:** Bump eslint from 8.38.0 to 8.39.0 ([#136](https://github.com/flex-development/docast/issues/136))
- [[`1d1562c`](https://github.com/flex-development/docast/commit/1d1562c84752da6f5b9954b7840489b8c11316f9)] **deps-dev:** Bump eslint from 8.45.0 to 8.46.0 ([#231](https://github.com/flex-development/docast/issues/231))
- [[`d59abcd`](https://github.com/flex-development/docast/commit/d59abcda11d5c9246b69c6d747840c297cb12fb1)] **deps-dev:** Bump eslint from 8.46.0 to 8.47.0 ([#264](https://github.com/flex-development/docast/issues/264))
- [[`5784de5`](https://github.com/flex-development/docast/commit/5784de5777555a79c4e8417a6873e92b7fcb9b64)] **deps-dev:** Bump eslint from 9.20.0 to 9.20.1 in the eslint group ([#749](https://github.com/flex-development/docast/issues/749))
- [[`0f79ba8`](https://github.com/flex-development/docast/commit/0f79ba8dc13bcf75d5d7c8db07268eb420caf612)] **deps-dev:** Bump eslint-config-prettier from 8.10.0 to 9.0.0 ([#247](https://github.com/flex-development/docast/issues/247))
- [[`89376f2`](https://github.com/flex-development/docast/commit/89376f23c9a398a21b0f7301111572c50b4366f2)] **deps-dev:** Bump eslint-config-prettier from 8.6.0 to 8.7.0 ([#25](https://github.com/flex-development/docast/issues/25))
- [[`9fe2857`](https://github.com/flex-development/docast/commit/9fe2857f5ecfb21a1c505de5b26b7c9646e88b61)] **deps-dev:** Bump eslint-config-prettier from 8.7.0 to 8.8.0 ([#71](https://github.com/flex-development/docast/issues/71))
- [[`fed6401`](https://github.com/flex-development/docast/commit/fed64013120df9536611c691062acbc3a3d8dc37)] **deps-dev:** Bump eslint-config-prettier from 8.8.0 to 8.9.0 ([#229](https://github.com/flex-development/docast/issues/229))
- [[`d8d8d9c`](https://github.com/flex-development/docast/commit/d8d8d9c27ef881d62fbced8d8cec674b05a2616e)] **deps-dev:** Bump eslint-config-prettier from 8.9.0 to 8.10.0 ([#241](https://github.com/flex-development/docast/issues/241))
- [[`9147303`](https://github.com/flex-development/docast/commit/9147303cbb5f616099f37544ac23912df5f81029)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.5.5 to 3.6.0 ([#259](https://github.com/flex-development/docast/issues/259))
- [[`51c972e`](https://github.com/flex-development/docast/commit/51c972ec5ddde1ce71ba2bb37cbee9f3f54fbc2e)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.6.1 to 3.6.3 ([#609](https://github.com/flex-development/docast/issues/609))
- [[`5396d0b`](https://github.com/flex-development/docast/commit/5396d0b94cf37424fa9e02c59eced4a3053a9b0b)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.7.0 to 3.8.0 ([#753](https://github.com/flex-development/docast/issues/753))
- [[`ae2a7db`](https://github.com/flex-development/docast/commit/ae2a7db569abf0b7d32303aea0addb0b730a3872)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.8.0 to 3.8.3 ([#760](https://github.com/flex-development/docast/issues/760))
- [[`773e93e`](https://github.com/flex-development/docast/commit/773e93eb608f6f08d05bd8fcea78836cd945cd24)] **deps-dev:** Bump eslint-plugin-chai-expect from 3.0.0 to 3.1.0 ([#500](https://github.com/flex-development/docast/issues/500))
- [[`ea8ba0a`](https://github.com/flex-development/docast/commit/ea8ba0ae8aefefacad5d6cf64c7a54dfdb301a9a)] **deps-dev:** Bump eslint-plugin-import from 2.27.5 to 2.28.0 ([#230](https://github.com/flex-development/docast/issues/230))
- [[`15ab8e2`](https://github.com/flex-development/docast/commit/15ab8e27577cdccb3d4252511725ff1f8cf88233)] **deps-dev:** Bump eslint-plugin-import from 2.29.1 to 2.30.0 ([#616](https://github.com/flex-development/docast/issues/616))
- [[`460e45d`](https://github.com/flex-development/docast/commit/460e45dc1e4779cab90ee0a50a9b7610a459a5b7)] **deps-dev:** bump eslint-plugin-import from 2.30.0 to 2.31.0 ([#651](https://github.com/flex-development/docast/issues/651))
- [[`9caabe2`](https://github.com/flex-development/docast/commit/9caabe279a3e0adabb01f850588235cc89ebb1ab)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.0.1 to 40.0.2 ([#44](https://github.com/flex-development/docast/issues/44))
- [[`a26cdb9`](https://github.com/flex-development/docast/commit/a26cdb97b00938499d23a5d30bb13636cbc0def8)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.0.2 to 40.0.3 ([#54](https://github.com/flex-development/docast/issues/54))
- [[`ff731a8`](https://github.com/flex-development/docast/commit/ff731a8138522a96ba623d587df9f757b549caac)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.0.3 to 40.1.0 ([#60](https://github.com/flex-development/docast/issues/60))
- [[`0ac4ac9`](https://github.com/flex-development/docast/commit/0ac4ac9b234312d047c7e3e10628a6aa499644cf)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.1.0 to 40.1.1 ([#96](https://github.com/flex-development/docast/issues/96))
- [[`3a7c989`](https://github.com/flex-development/docast/commit/3a7c989d32142dd58590eb9e9c52ce699f78e64f)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.1.2 to 40.3.0 ([#112](https://github.com/flex-development/docast/issues/112))
- [[`57c4d16`](https://github.com/flex-development/docast/commit/57c4d1607dd673e676eae31a060c59e8a413ffc5)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.0.4 to 48.0.5 ([#324](https://github.com/flex-development/docast/issues/324))
- [[`419af74`](https://github.com/flex-development/docast/commit/419af74c059940bf9b468a2d3df0fbc5e971621d)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.0.5 to 48.0.6 ([#327](https://github.com/flex-development/docast/issues/327))
- [[`53b0760`](https://github.com/flex-development/docast/commit/53b07603fde95c13979b45971cb75c3b3e4e59d9)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.0.6 to 48.1.0 ([#342](https://github.com/flex-development/docast/issues/342))
- [[`0e1ecb3`](https://github.com/flex-development/docast/commit/0e1ecb310ad7e2c2dfbec14fff4d5c7f52fb3e92)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.1.0 to 48.2.0 ([#363](https://github.com/flex-development/docast/issues/363))
- [[`ac0bd9e`](https://github.com/flex-development/docast/commit/ac0bd9e2792d0b899baddefd73dc7019be94f043)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.10.2 to 48.11.0 ([#580](https://github.com/flex-development/docast/issues/580))
- [[`31e742e`](https://github.com/flex-development/docast/commit/31e742ec61d5705a78ac831a0a4f2ff9029f74fe)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.11.0 to 49.0.0 ([#585](https://github.com/flex-development/docast/issues/585))
- [[`8e3e206`](https://github.com/flex-development/docast/commit/8e3e20645c198b40da5c17b00e094680ccb335c7)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.0 to 48.2.1 ([#378](https://github.com/flex-development/docast/issues/378))
- [[`12093c7`](https://github.com/flex-development/docast/commit/12093c7a324261f006d3bc5d3fde1fbd84211a02)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.1 to 48.2.2 ([#402](https://github.com/flex-development/docast/issues/402))
- [[`4f5185f`](https://github.com/flex-development/docast/commit/4f5185f86d5bb9eb717fea2e9c8e54b83a1cc39b)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.12 to 48.3.0 ([#511](https://github.com/flex-development/docast/issues/511))
- [[`92c76d9`](https://github.com/flex-development/docast/commit/92c76d983d6c8b255fe8b53a566230d8f78e0104)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.2 to 48.2.3 ([#412](https://github.com/flex-development/docast/issues/412))
- [[`3f67acf`](https://github.com/flex-development/docast/commit/3f67acfc13c63f247c7597f065e171ac5eac88fb)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.3 to 48.2.4 ([#457](https://github.com/flex-development/docast/issues/457))
- [[`a469b2e`](https://github.com/flex-development/docast/commit/a469b2e87d00f6f4c3daf0c55a804fa28c508a37)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.4 to 48.2.5 ([#462](https://github.com/flex-development/docast/issues/462))
- [[`e010996`](https://github.com/flex-development/docast/commit/e010996d2245c1b4d7ab65953a0cc95df1a40739)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.5 to 48.2.6 ([#470](https://github.com/flex-development/docast/issues/470))
- [[`bab0fdd`](https://github.com/flex-development/docast/commit/bab0fddf9cb51e0830b26997b844c951d08128b2)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.6 to 48.2.7 ([#481](https://github.com/flex-development/docast/issues/481))
- [[`3001dc1`](https://github.com/flex-development/docast/commit/3001dc17bec83049479426b9c863114058eeb160)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.7 to 48.2.8 ([#489](https://github.com/flex-development/docast/issues/489))
- [[`1f7d7bc`](https://github.com/flex-development/docast/commit/1f7d7bc9a81fe0513cf47eb6abd01f4241b12b78)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.8 to 48.2.9 ([#490](https://github.com/flex-development/docast/issues/490))
- [[`139125c`](https://github.com/flex-development/docast/commit/139125c6fc45f64bccc01427ee90e5516ffeef31)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.9 to 48.2.12 ([#499](https://github.com/flex-development/docast/issues/499))
- [[`acb4fa8`](https://github.com/flex-development/docast/commit/acb4fa8397f8b66a6adedaf5cb8383ff2c7cc545)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.3.0 to 48.4.0 ([#513](https://github.com/flex-development/docast/issues/513))
- [[`42e1d6b`](https://github.com/flex-development/docast/commit/42e1d6b57b96205eb2246fd1531c24641de49d43)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.4.0 to 48.5.0 ([#516](https://github.com/flex-development/docast/issues/516))
- [[`dfc4564`](https://github.com/flex-development/docast/commit/dfc45648941f4bebaf8f2a34c868d9b79adc3181)] **deps-dev:** bump eslint-plugin-jsdoc from 48.5.0 to 48.7.0
- [[`69e2472`](https://github.com/flex-development/docast/commit/69e24723c1c4f708975e20449fd7e0d77b6396f5)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.7.0 to 48.8.3 ([#552](https://github.com/flex-development/docast/issues/552))
- [[`875960f`](https://github.com/flex-development/docast/commit/875960fb34829c8bfb748a06fd126104b2fee95c)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.8.3 to 48.10.2 ([#572](https://github.com/flex-development/docast/issues/572))
- [[`56b2243`](https://github.com/flex-development/docast/commit/56b2243d2ba42fea1b8a2c28fb867bd8b2de1531)] **deps-dev:** Bump eslint-plugin-jsdoc from 49.0.0 to 50.0.0 ([#590](https://github.com/flex-development/docast/issues/590))
- [[`e4f557c`](https://github.com/flex-development/docast/commit/e4f557c39ec949329f3bf2ae226313001fcecccd)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.0.0 to 50.0.1 ([#594](https://github.com/flex-development/docast/issues/594))
- [[`a2018a3`](https://github.com/flex-development/docast/commit/a2018a3f8fc0a355ed321aa1c48c4b2e08cc3612)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.0.1 to 50.2.1 ([#598](https://github.com/flex-development/docast/issues/598))
- [[`0bdd407`](https://github.com/flex-development/docast/commit/0bdd40740ab6d1e3508ca0f4d386a10a6a932d95)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.2.1 to 50.2.2 ([#599](https://github.com/flex-development/docast/issues/599))
- [[`cdf574c`](https://github.com/flex-development/docast/commit/cdf574ca216e7f330db1d0250154a62d723a8ba4)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.2.2 to 50.2.3 ([#630](https://github.com/flex-development/docast/issues/630))
- [[`07b0aac`](https://github.com/flex-development/docast/commit/07b0aaccef3b1ec9acd45ee54344cb68bdfafb43)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.2.3 to 50.2.4 ([#636](https://github.com/flex-development/docast/issues/636))
- [[`633d788`](https://github.com/flex-development/docast/commit/633d78801b5e4745ead2a694ea76a35335c205f6)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.2.4 to 50.2.5 ([#643](https://github.com/flex-development/docast/issues/643))
- [[`b66878a`](https://github.com/flex-development/docast/commit/b66878af06675ab11c2a46289578cd40b420927a)] **deps-dev:** bump eslint-plugin-jsdoc from 50.2.5 to 50.3.0 ([#645](https://github.com/flex-development/docast/issues/645))
- [[`1b52afb`](https://github.com/flex-development/docast/commit/1b52afbb8230bfdac2946e090b6faf2880e7d226)] **deps-dev:** bump eslint-plugin-jsdoc from 50.3.0 to 50.3.1 ([#649](https://github.com/flex-development/docast/issues/649))
- [[`3fb6b66`](https://github.com/flex-development/docast/commit/3fb6b66d7480875f4b10e491c04813fe52d69850)] **deps-dev:** bump eslint-plugin-jsdoc from 50.3.1 to 50.3.2 ([#666](https://github.com/flex-development/docast/issues/666))
- [[`5614b28`](https://github.com/flex-development/docast/commit/5614b285182f1f66b83c71eea9b6bf49cb99112f)] **deps-dev:** bump eslint-plugin-jsdoc from 50.3.2 to 50.4.1 ([#670](https://github.com/flex-development/docast/issues/670))
- [[`6a2d266`](https://github.com/flex-development/docast/commit/6a2d266872d925705315fb194ee9dcebc023b9a3)] **deps-dev:** bump eslint-plugin-jsdoc from 50.4.1 to 50.4.3 ([#674](https://github.com/flex-development/docast/issues/674))
- [[`9ccc862`](https://github.com/flex-development/docast/commit/9ccc86292976ffc3972e3b052b9214948cbac4de)] **deps-dev:** bump eslint-plugin-jsdoc from 50.6.1 to 50.6.2 ([#721](https://github.com/flex-development/docast/issues/721))
- [[`2458af6`](https://github.com/flex-development/docast/commit/2458af68d46f8b19d173a2f0e51b1c23d8826fc6)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.2 to 50.6.3 ([#730](https://github.com/flex-development/docast/issues/730))
- [[`c7c29f5`](https://github.com/flex-development/docast/commit/c7c29f58f7be8ad3bc0827dd907f0528ae16d2f9)] **deps-dev:** Bump eslint-plugin-jsonc from 2.13.0 to 2.14.1 ([#391](https://github.com/flex-development/docast/issues/391))
- [[`d846992`](https://github.com/flex-development/docast/commit/d846992bdf02180561ea9b228511369cea3ce87e)] **deps-dev:** Bump eslint-plugin-jsonc from 2.14.1 to 2.15.0 ([#406](https://github.com/flex-development/docast/issues/406))
- [[`a080b7c`](https://github.com/flex-development/docast/commit/a080b7c727c5ed42eb671ba172cea68cdcccdc7c)] **deps-dev:** Bump eslint-plugin-jsonc from 2.15.0 to 2.15.1 ([#422](https://github.com/flex-development/docast/issues/422))
- [[`68f4224`](https://github.com/flex-development/docast/commit/68f4224f7278ab0032eed545fd5d7543f1e8f524)] **deps-dev:** Bump eslint-plugin-jsonc from 2.15.1 to 2.16.0 ([#474](https://github.com/flex-development/docast/issues/474))
- [[`107d65e`](https://github.com/flex-development/docast/commit/107d65e39e8957e4e6c4488d3384bac107511a01)] **deps-dev:** bump eslint-plugin-jsonc from 2.18.2 to 2.19.0 ([#727](https://github.com/flex-development/docast/issues/727))
- [[`b711858`](https://github.com/flex-development/docast/commit/b7118581e7aab9675b3b9686a0f1ff22012b2100)] **deps-dev:** Bump eslint-plugin-jsonc from 2.19.0 to 2.19.1 ([#735](https://github.com/flex-development/docast/issues/735))
- [[`20cb124`](https://github.com/flex-development/docast/commit/20cb124fb4e1bf77a6debeb5302324899e9ac699)] **deps-dev:** Bump eslint-plugin-jsonc from 2.6.0 to 2.7.0 ([#58](https://github.com/flex-development/docast/issues/58))
- [[`445f908`](https://github.com/flex-development/docast/commit/445f90814d1cc13a5fad62fc3686c0dbf38a72fe)] **deps-dev:** Bump eslint-plugin-jsonc from 2.7.0 to 2.8.0 ([#166](https://github.com/flex-development/docast/issues/166))
- [[`6b9afcf`](https://github.com/flex-development/docast/commit/6b9afcf0763ff99c4c69d619a49b461eb62bec2a)] **deps-dev:** Bump eslint-plugin-markdown from 3.0.0 to 3.0.1 ([#232](https://github.com/flex-development/docast/issues/232))
- [[`5197d51`](https://github.com/flex-development/docast/commit/5197d51d7fc2012dd3060d6af8f16b37a264e1ea)] **deps-dev:** Bump eslint-plugin-markdown from 3.0.1 to 4.0.1 ([#377](https://github.com/flex-development/docast/issues/377))
- [[`8aaaced`](https://github.com/flex-development/docast/commit/8aaacedce6a3304f6cb548e7dfd57b06d94835f1)] **deps-dev:** Bump eslint-plugin-markdown from 4.0.1 to 5.0.0 ([#447](https://github.com/flex-development/docast/issues/447))
- [[`fd21ca8`](https://github.com/flex-development/docast/commit/fd21ca82b5a2773ddf1118d232f70bb51ece3cf8)] **deps-dev:** Bump eslint-plugin-markdownlint from 0.4.0 to 0.4.1 ([#32](https://github.com/flex-development/docast/issues/32))
- [[`2f53a93`](https://github.com/flex-development/docast/commit/2f53a93646637d1ec8b8a6b965f715466d169750)] **deps-dev:** Bump eslint-plugin-markdownlint from 0.4.1 to 0.5.0 ([#268](https://github.com/flex-development/docast/issues/268))
- [[`1d46e14`](https://github.com/flex-development/docast/commit/1d46e14bec48849b3b2ad59d38fd30868d4395b8)] **deps-dev:** Bump eslint-plugin-markdownlint from 0.5.0 to 0.6.0 ([#453](https://github.com/flex-development/docast/issues/453))
- [[`eeea6ba`](https://github.com/flex-development/docast/commit/eeea6ba4d41391e27c526098142859de8c8204cf)] **deps-dev:** Bump eslint-plugin-n from 17.10.0 to 17.10.1 ([#565](https://github.com/flex-development/docast/issues/565))
- [[`98efacd`](https://github.com/flex-development/docast/commit/98efacdcfaa379167c7ae8f42e15c7c8da6de158)] **deps-dev:** Bump eslint-plugin-n from 17.10.1 to 17.10.2 ([#582](https://github.com/flex-development/docast/issues/582))
- [[`9e30661`](https://github.com/flex-development/docast/commit/9e306614e608e54c176bef59a6c2a9339f19ce32)] **deps-dev:** Bump eslint-plugin-n from 17.10.2 to 17.10.3 ([#634](https://github.com/flex-development/docast/issues/634))
- [[`9e0525c`](https://github.com/flex-development/docast/commit/9e0525c68667d34239fe68eed68f54935995ab59)] **deps-dev:** bump eslint-plugin-n from 17.10.3 to 17.11.1 ([#664](https://github.com/flex-development/docast/issues/664))
- [[`9b86fdd`](https://github.com/flex-development/docast/commit/9b86fddf29ad569cc00827d34972ebe83cd6b18c)] **deps-dev:** bump eslint-plugin-n from 17.11.1 to 17.12.0 ([#687](https://github.com/flex-development/docast/issues/687))
- [[`4c45d65`](https://github.com/flex-development/docast/commit/4c45d65307d761c405385fff285358dc7a775a65)] **deps-dev:** bump eslint-plugin-n from 17.12.0 to 17.13.0 ([#695](https://github.com/flex-development/docast/issues/695))
- [[`9d29281`](https://github.com/flex-development/docast/commit/9d29281647b7e3afa9ee0741a685cfdfa490279d)] **deps-dev:** Bump eslint-plugin-n from 17.9.0 to 17.10.0 ([#562](https://github.com/flex-development/docast/issues/562))
- [[`357146b`](https://github.com/flex-development/docast/commit/357146bee263fc1041c14a86a30781f6efda07a3)] **deps-dev:** Bump eslint-plugin-promise from 6.1.1 to 6.2.0 ([#477](https://github.com/flex-development/docast/issues/477))
- [[`527f910`](https://github.com/flex-development/docast/commit/527f9109d8dbbed29c0cf04f944c05afe9727b09)] **deps-dev:** Bump eslint-plugin-promise from 6.2.0 to 6.4.0 ([#522](https://github.com/flex-development/docast/issues/522))
- [[`bbc8112`](https://github.com/flex-development/docast/commit/bbc8112e51ac2ce8c4ce83ed9642e96396e7faf0)] **deps-dev:** Bump eslint-plugin-promise from 6.4.0 to 6.6.0 ([#551](https://github.com/flex-development/docast/issues/551))
- [[`502b433`](https://github.com/flex-development/docast/commit/502b433ddee0c71e523c46267c259fa8119936f2)] **deps-dev:** Bump eslint-plugin-promise from 6.6.0 to 7.0.0 ([#558](https://github.com/flex-development/docast/issues/558))
- [[`1aff266`](https://github.com/flex-development/docast/commit/1aff266ba6e67401f1f5f5231f95c30c0ea24c3e)] **deps-dev:** Bump eslint-plugin-promise from 7.0.0 to 7.1.0 ([#586](https://github.com/flex-development/docast/issues/586))
- [[`74b7512`](https://github.com/flex-development/docast/commit/74b7512579d93d8455a92bf570b50e26514b1511)] **deps-dev:** Bump eslint-plugin-unicorn from 45.0.2 to 46.0.0 ([#20](https://github.com/flex-development/docast/issues/20))
- [[`92d03b1`](https://github.com/flex-development/docast/commit/92d03b1c2e0000e6995c274d888e8239102d58d4)] **deps-dev:** Bump eslint-plugin-unicorn from 50.0.1 to 51.0.0 ([#323](https://github.com/flex-development/docast/issues/323))
- [[`a0f9527`](https://github.com/flex-development/docast/commit/a0f952702631c754fda2e383d003c1a2faec584e)] **deps-dev:** Bump eslint-plugin-unicorn from 51.0.0 to 51.0.1 ([#326](https://github.com/flex-development/docast/issues/326))
- [[`9084745`](https://github.com/flex-development/docast/commit/908474566c4ab37cc11e77aa92672f5cd3c210cc)] **deps-dev:** Bump eslint-plugin-unicorn from 51.0.1 to 52.0.0 ([#410](https://github.com/flex-development/docast/issues/410))
- [[`85473ae`](https://github.com/flex-development/docast/commit/85473ae9dd09fbf4fb108ac2e2e33171ac3a78c9)] **deps-dev:** Bump eslint-plugin-unicorn from 52.0.0 to 53.0.0 ([#458](https://github.com/flex-development/docast/issues/458))
- [[`c8aeb14`](https://github.com/flex-development/docast/commit/c8aeb14d079e5965fee3b3ed463db3ece811cf40)] **deps-dev:** Bump eslint-plugin-unicorn from 53.0.0 to 54.0.0 ([#504](https://github.com/flex-development/docast/issues/504))
- [[`6b3c39e`](https://github.com/flex-development/docast/commit/6b3c39e53b7f05abe5a170052bf1660a017a05a4)] **deps-dev:** Bump eslint-plugin-unicorn from 54.0.0 to 55.0.0 ([#560](https://github.com/flex-development/docast/issues/560))
- [[`5ec7352`](https://github.com/flex-development/docast/commit/5ec7352a4dee88e86abcdd6ae6060234f91653df)] **deps-dev:** bump eslint-plugin-unicorn from 55.0.0 to 56.0.0 ([#652](https://github.com/flex-development/docast/issues/652))
- [[`4ae0b84`](https://github.com/flex-development/docast/commit/4ae0b84c5e086b210e2e72bbbb02c9dc78962693)] **deps-dev:** Bump eslint-plugin-yml from 1.12.2 to 1.13.1 ([#390](https://github.com/flex-development/docast/issues/390))
- [[`81053c2`](https://github.com/flex-development/docast/commit/81053c28697eb6dd44f35b187985ef238933c2a3)] **deps-dev:** Bump eslint-plugin-yml from 1.13.1 to 1.13.2 ([#396](https://github.com/flex-development/docast/issues/396))
- [[`2bda3e8`](https://github.com/flex-development/docast/commit/2bda3e8c0b94210451d1c2c7d4e40176aa1a75a1)] **deps-dev:** Bump eslint-plugin-yml from 1.13.2 to 1.14.0 ([#407](https://github.com/flex-development/docast/issues/407))
- [[`e1f5492`](https://github.com/flex-development/docast/commit/e1f54922f5ae50178e8654292725f2968ddc1c78)] **deps-dev:** bump eslint-plugin-yml from 1.14.0 to 1.15.0 ([#688](https://github.com/flex-development/docast/issues/688))
- [[`75be90b`](https://github.com/flex-development/docast/commit/75be90beb5e68e8b8c9db52476d778403955a0d2)] **deps-dev:** Bump eslint-plugin-yml from 1.16.0 to 1.17.0 ([#756](https://github.com/flex-development/docast/issues/756))
- [[`2880780`](https://github.com/flex-development/docast/commit/28807800d7783ab02c7d9b444958d8605c80b120)] **deps-dev:** Bump eslint-plugin-yml from 1.5.0 to 1.7.0 ([#156](https://github.com/flex-development/docast/issues/156))
- [[`b90fab6`](https://github.com/flex-development/docast/commit/b90fab6b1acc8053c2313b3166231201d3169d5c)] **deps-dev:** bump globals from 15.10.0 to 15.11.0 ([#659](https://github.com/flex-development/docast/issues/659))
- [[`93e32af`](https://github.com/flex-development/docast/commit/93e32afddad4ce019adabee0850eae4c663c6592)] **deps-dev:** bump globals from 15.11.0 to 15.12.0 ([#694](https://github.com/flex-development/docast/issues/694))
- [[`173b5d1`](https://github.com/flex-development/docast/commit/173b5d1b7d6072d8b3f87ccf2d4484627b9af014)] **deps-dev:** Bump globals from 15.14.0 to 15.15.0 ([#751](https://github.com/flex-development/docast/issues/751))
- [[`427b511`](https://github.com/flex-development/docast/commit/427b511dc60042c3f0ca9ecb7680072e5effa3d4)] **deps-dev:** Bump globals from 15.8.0 to 15.9.0 ([#577](https://github.com/flex-development/docast/issues/577))
- [[`96154f1`](https://github.com/flex-development/docast/commit/96154f10311b83ab33d1de90a622fd6590c7f2e5)] **deps-dev:** bump globals from 15.9.0 to 15.10.0 ([#648](https://github.com/flex-development/docast/issues/648))
- [[`a09a3cd`](https://github.com/flex-development/docast/commit/a09a3cdb2a9c8c8805641ce9873f9cd11a355d52)] **deps-dev:** Bump graphql from 16.7.1 to 16.8.0 ([#272](https://github.com/flex-development/docast/issues/272))
- [[`d12d754`](https://github.com/flex-development/docast/commit/d12d754d645608ef222ad1fe0ccd480539030cdf)] **deps-dev:** Bump graphql from 16.8.0 to 16.8.1 ([#299](https://github.com/flex-development/docast/issues/299))
- [[`f7c20f2`](https://github.com/flex-development/docast/commit/f7c20f29aede30316aadf9b4f09a4107eb06b4bf)] **deps-dev:** Bump graphql-config from 4.4.1 to 4.5.0 ([#28](https://github.com/flex-development/docast/issues/28))
- [[`80006b5`](https://github.com/flex-development/docast/commit/80006b5578c1ab673eca468350c7c0778d5bac36)] **deps-dev:** Bump happy-dom from 21.0.3 to 21.0.4 ([#955](https://github.com/flex-development/docast/issues/955))
- [[`24e42d4`](https://github.com/flex-development/docast/commit/24e42d4c690ee461529a7303fbae600e75997055)] **deps-dev:** Bump husky from 9.0.10 to 9.0.11 ([#343](https://github.com/flex-development/docast/issues/343))
- [[`87272f6`](https://github.com/flex-development/docast/commit/87272f6fc554dff93585e62243c4b6139e005ff5)] **deps-dev:** Bump husky from 9.0.11 to 9.1.0 ([#547](https://github.com/flex-development/docast/issues/547))
- [[`82ede0b`](https://github.com/flex-development/docast/commit/82ede0b1531a5a205068fccdc03a66aa8a434449)] **deps-dev:** Bump husky from 9.0.7 to 9.0.10 ([#320](https://github.com/flex-development/docast/issues/320))
- [[`656843e`](https://github.com/flex-development/docast/commit/656843eb2a6bddbb4626a653e344a268e7eae46e)] **deps-dev:** Bump husky from 9.1.0 to 9.1.1 ([#549](https://github.com/flex-development/docast/issues/549))
- [[`bf72949`](https://github.com/flex-development/docast/commit/bf7294923f4ba58a0b91c5546bcc5e706e9dc324)] **deps-dev:** Bump husky from 9.1.1 to 9.1.2 ([#561](https://github.com/flex-development/docast/issues/561))
- [[`525d432`](https://github.com/flex-development/docast/commit/525d432ed2d856f93f95e2a6efd77efbaaee433b)] **deps-dev:** Bump husky from 9.1.2 to 9.1.3 ([#566](https://github.com/flex-development/docast/issues/566))
- [[`ac3042d`](https://github.com/flex-development/docast/commit/ac3042daea322a7bfe09552af9122bd9755f8485)] **deps-dev:** Bump husky from 9.1.3 to 9.1.4 ([#575](https://github.com/flex-development/docast/issues/575))
- [[`c04111d`](https://github.com/flex-development/docast/commit/c04111dcb308a5e3a2d9404d69453ec921c11e32)] **deps-dev:** Bump husky from 9.1.4 to 9.1.5 ([#605](https://github.com/flex-development/docast/issues/605))
- [[`4449e96`](https://github.com/flex-development/docast/commit/4449e96535464cb05154f3bb3a25d5e2430e279b)] **deps-dev:** Bump husky from 9.1.5 to 9.1.6 ([#627](https://github.com/flex-development/docast/issues/627))
- [[`8fa04e4`](https://github.com/flex-development/docast/commit/8fa04e4c43559a2c7fa42661c73e33a1bbb22537)] **deps-dev:** Bump jsonc-eslint-parser from 2.1.0 to 2.2.0 ([#34](https://github.com/flex-development/docast/issues/34))
- [[`aca973e`](https://github.com/flex-development/docast/commit/aca973e14eb544a2cd561924676dbde8daf22dad)] **deps-dev:** Bump jsonc-eslint-parser from 2.2.0 to 2.3.0 ([#163](https://github.com/flex-development/docast/issues/163))
- [[`6960317`](https://github.com/flex-development/docast/commit/696031707f726a45514ca5798b25f89b372dbf25)] **deps-dev:** Bump lint-staged from 13.1.2 to 13.2.0 ([#42](https://github.com/flex-development/docast/issues/42))
- [[`8cc5ffb`](https://github.com/flex-development/docast/commit/8cc5ffb64bee1d6827f52d0d41752d5d6d50d52b)] **deps-dev:** Bump lint-staged from 13.2.1 to 13.2.2 ([#141](https://github.com/flex-development/docast/issues/141))
- [[`117a47b`](https://github.com/flex-development/docast/commit/117a47b5971b3067331056815d15e7cf45838afa)] **deps-dev:** Bump lint-staged from 15.2.0 to 15.2.1 ([#319](https://github.com/flex-development/docast/issues/319))
- [[`7eeec71`](https://github.com/flex-development/docast/commit/7eeec715b3032866d81e6c23c6b64c03f9a43891)] **deps-dev:** Bump lint-staged from 15.2.1 to 15.2.2 ([#328](https://github.com/flex-development/docast/issues/328))
- [[`dd5ea26`](https://github.com/flex-development/docast/commit/dd5ea26c6eec0f7c4ced755b896e1cc1f6cd76a7)] **deps-dev:** Bump lint-staged from 15.2.2 to 15.2.4 ([#468](https://github.com/flex-development/docast/issues/468))
- [[`61b5590`](https://github.com/flex-development/docast/commit/61b5590742fd133effc4aad20f7feb6e8f71b271)] **deps-dev:** Bump lint-staged from 15.2.4 to 15.2.5 ([#473](https://github.com/flex-development/docast/issues/473))
- [[`73ba9db`](https://github.com/flex-development/docast/commit/73ba9db2f66c5fd8b77b632fff69c2620ee870e5)] **deps-dev:** Bump lint-staged from 15.2.5 to 15.2.6 ([#496](https://github.com/flex-development/docast/issues/496))
- [[`9861daa`](https://github.com/flex-development/docast/commit/9861daa7a3a08b8865191f0d86ea22db390a188e)] **deps-dev:** Bump lint-staged from 15.2.6 to 15.2.7 ([#497](https://github.com/flex-development/docast/issues/497))
- [[`ae1e291`](https://github.com/flex-development/docast/commit/ae1e291f30e054c1a094326890325addb6588d5c)] **deps-dev:** Bump lint-staged from 15.2.7 to 15.2.8 ([#581](https://github.com/flex-development/docast/issues/581))
- [[`0f9acad`](https://github.com/flex-development/docast/commit/0f9acada7ef16fbee34bd87bfbadfbd70082bac5)] **deps-dev:** Bump lint-staged from 15.2.8 to 15.2.9 ([#595](https://github.com/flex-development/docast/issues/595))
- [[`e305f19`](https://github.com/flex-development/docast/commit/e305f19e261dde3a46ab797d730a1f8bd87dad6b)] **deps-dev:** Bump lint-staged from 15.2.9 to 15.2.10 ([#613](https://github.com/flex-development/docast/issues/613))
- [[`58d2577`](https://github.com/flex-development/docast/commit/58d257702cbc8b1577d12bf0bb28e64722452aa7)] **deps-dev:** Bump node-notifier from 10.0.1 to 11.0.0 ([#935](https://github.com/flex-development/docast/issues/935))
- [[`f4650a9`](https://github.com/flex-development/docast/commit/f4650a91dd859e8996f38dd57bd7a3835897fe6c)] **deps-dev:** Bump node-notifier from 11.0.0 to 12.0.0 ([#963](https://github.com/flex-development/docast/issues/963))
- [[`2904412`](https://github.com/flex-development/docast/commit/290441275eeefea1fe535b1a00aba61cff6ace35)] **deps-dev:** Bump prettier from 2.8.4 to 2.8.5 ([#61](https://github.com/flex-development/docast/issues/61))
- [[`6d934da`](https://github.com/flex-development/docast/commit/6d934dae120e1db023e775c655104e00cc4ec06a)] **deps-dev:** Bump prettier from 2.8.5 to 2.8.6 ([#69](https://github.com/flex-development/docast/issues/69))
- [[`96dd7c3`](https://github.com/flex-development/docast/commit/96dd7c38945c901e71e5f98373815b9fd3d5b963)] **deps-dev:** Bump prettier from 2.8.6 to 2.8.7 ([#78](https://github.com/flex-development/docast/issues/78))
- [[`d79ce3f`](https://github.com/flex-development/docast/commit/d79ce3f2af12341db27c15ffcd42a7e5cbca224c)] **deps-dev:** Bump prettier from 2.8.7 to 2.8.8 ([#135](https://github.com/flex-development/docast/issues/135))
- [[`947b9e3`](https://github.com/flex-development/docast/commit/947b9e3d94966290bf407f4c871ea1744755debe)] **deps-dev:** Bump prettier from 3.0.0 to 3.0.1 ([#240](https://github.com/flex-development/docast/issues/240))
- [[`5b429bf`](https://github.com/flex-development/docast/commit/5b429bfd3bbd6745faed35c2402c38e0c37619dd)] **deps-dev:** Bump prettier from 3.2.4 to 3.2.5 ([#321](https://github.com/flex-development/docast/issues/321))
- [[`58ef34a`](https://github.com/flex-development/docast/commit/58ef34a1f6b5aeb3947c0f748491803d44976aaa)] **deps-dev:** Bump prettier from 3.2.5 to 3.3.0 ([#484](https://github.com/flex-development/docast/issues/484))
- [[`cb09aef`](https://github.com/flex-development/docast/commit/cb09aefc76550aa7d68a2af0118ef6b79966be70)] **deps-dev:** Bump prettier from 3.3.0 to 3.3.1 ([#488](https://github.com/flex-development/docast/issues/488))
- [[`a325c1a`](https://github.com/flex-development/docast/commit/a325c1a5989c51660cce4056d9b021afe00f8fd0)] **deps-dev:** Bump prettier from 3.3.1 to 3.3.2 ([#495](https://github.com/flex-development/docast/issues/495))
- [[`f27169d`](https://github.com/flex-development/docast/commit/f27169da4bca79840d8ac0a417642cca9c6f9c3b)] **deps-dev:** Bump prettier from 3.3.2 to 3.3.3 ([#544](https://github.com/flex-development/docast/issues/544))
- [[`f5a158d`](https://github.com/flex-development/docast/commit/f5a158d7b3a8578da4d02474fd25df290b157053)] **deps-dev:** Bump prettier from 3.4.2 to 3.5.0 ([#746](https://github.com/flex-development/docast/issues/746))
- [[`bf86256`](https://github.com/flex-development/docast/commit/bf862566ff93e1f38a6bbc995e1a75c965d4f7e1)] **deps-dev:** Bump prettier from 3.5.0 to 3.5.1 ([#752](https://github.com/flex-development/docast/issues/752))
- [[`515a589`](https://github.com/flex-development/docast/commit/515a589302472fcc730ef1b12548f3d13cbc819d)] **deps-dev:** bump remark-directive from 3.0.0 to 3.0.1 in the remark group ([#725](https://github.com/flex-development/docast/issues/725))
- [[`72df17d`](https://github.com/flex-development/docast/commit/72df17d281075a33f5d5504ee3820ef4fb25691b)] **deps-dev:** Bump remark-gfm from 4.0.0 to 4.0.1 in the remark group ([#747](https://github.com/flex-development/docast/issues/747))
- [[`0086953`](https://github.com/flex-development/docast/commit/0086953c9b429656b6422378615ec8bf83205404)] **deps-dev:** Bump rolldown from 1.2.14 to 1.2.15 ([#959](https://github.com/flex-development/docast/issues/959))
- [[`a8d3c86`](https://github.com/flex-development/docast/commit/a8d3c86b838db4d7fac42fbba767b78b82a67702)] **deps-dev:** Bump rolldown from 1.2.15 to 1.2.16 ([#962](https://github.com/flex-development/docast/issues/962))
- [[`554dd78`](https://github.com/flex-development/docast/commit/554dd78d90c80af68c89758e8b8766cf39c9e7af)] **deps-dev:** Bump rollup from 4.57.1 to 4.59.0 ([#848](https://github.com/flex-development/docast/issues/848))
- [[`67bf9b9`](https://github.com/flex-development/docast/commit/67bf9b95fdbd87007be44ecf9fef03f782e90e5d)] **deps-dev:** Bump rollup from 4.59.0 to 4.60.0 ([#870](https://github.com/flex-development/docast/issues/870))
- [[`814345b`](https://github.com/flex-development/docast/commit/814345b334e590cc26c07d8213a4020da356b00a)] **deps-dev:** Bump rollup from 4.60.0 to 4.60.1 ([#878](https://github.com/flex-development/docast/issues/878))
- [[`e26dda9`](https://github.com/flex-development/docast/commit/e26dda9711f8ed277fefb1a91469d51bf728943f)] **deps-dev:** Bump rollup from 4.60.1 to 4.60.2 ([#893](https://github.com/flex-development/docast/issues/893))
- [[`26fcc43`](https://github.com/flex-development/docast/commit/26fcc43c6d1b1beee200006028cc692876ce2e93)] **deps-dev:** Bump rollup from 4.64.10 to 4.64.12 ([#950](https://github.com/flex-development/docast/issues/950))
- [[`9b9c115`](https://github.com/flex-development/docast/commit/9b9c11570af5ec4491adabc12e72a13d52984ac3)] **deps-dev:** Bump rollup from 4.64.12 to 4.65.0 ([#958](https://github.com/flex-development/docast/issues/958))
- [[`c743448`](https://github.com/flex-development/docast/commit/c7434489dfbac3b0e2940af330d5766a202e8e74)] **deps-dev:** Bump rollup from 4.64.3 to 4.64.5 ([#937](https://github.com/flex-development/docast/issues/937))
- [[`9641754`](https://github.com/flex-development/docast/commit/96417543f9a086bc3f65dbee1440986c400291f6)] **deps-dev:** Bump rollup from 4.65.0 to 4.65.1 ([#960](https://github.com/flex-development/docast/issues/960))
- [[`bb0808d`](https://github.com/flex-development/docast/commit/bb0808d467320ae289abfdf01e7fd6663f6b5728)] **deps-dev:** Bump rollup from 4.65.1 to 4.66.0 ([#964](https://github.com/flex-development/docast/issues/964))
- [[`a93b6ad`](https://github.com/flex-development/docast/commit/a93b6ad619fe5f1e3e7fe33462737b1dd68371e1)] **deps-dev:** Bump rollup from 4.66.0 to 4.67.2 ([#966](https://github.com/flex-development/docast/issues/966))
- [[`fa830ee`](https://github.com/flex-development/docast/commit/fa830ee7c75ea6932396b65d58662da28a05338f)] **deps-dev:** Bump rollup from 4.67.2 to 4.67.4 ([#968](https://github.com/flex-development/docast/issues/968))
- [[`cc5d73a`](https://github.com/flex-development/docast/commit/cc5d73a69d74d6c76957e0cc8cf2e25c4ac1941d)] **deps-dev:** Bump rollup-plugin-dts from 6.3.0 to 6.4.0 ([#865](https://github.com/flex-development/docast/issues/865))
- [[`937a0c9`](https://github.com/flex-development/docast/commit/937a0c9d8a09d8d15df1f2673add3d2a5ec73e97)] **deps-dev:** Bump rollup-plugin-dts from 6.4.0 to 6.4.1 ([#871](https://github.com/flex-development/docast/issues/871))
- [[`b35cb5b`](https://github.com/flex-development/docast/commit/b35cb5babf590fbb653db3e471fa142745983b4b)] **deps-dev:** Bump semver from 7.3.8 to 7.4.0 ([#113](https://github.com/flex-development/docast/issues/113))
- [[`5239178`](https://github.com/flex-development/docast/commit/5239178b90f52a98fd531b839c30bd0912aa5dbb)] **deps-dev:** Bump semver from 7.4.0 to 7.5.0 ([#128](https://github.com/flex-development/docast/issues/128))
- [[`425c902`](https://github.com/flex-development/docast/commit/425c902e05afd9576d96f64e2bcc7137dd587b55)] **deps-dev:** Bump semver from 7.5.0 to 7.5.1 ([#168](https://github.com/flex-development/docast/issues/168))
- [[`84b337a`](https://github.com/flex-development/docast/commit/84b337aa06e106f8c96341407c465ccb5afea38e)] **deps-dev:** Bump semver from 7.5.1 to 7.5.2 ([#202](https://github.com/flex-development/docast/issues/202))
- [[`5adb82a`](https://github.com/flex-development/docast/commit/5adb82af05e959c4071e12bfeb91ebfcee6b11cd)] **deps-dev:** Bump the commitlint group with 1 update ([#224](https://github.com/flex-development/docast/issues/224))
- [[`0ee3d16`](https://github.com/flex-development/docast/commit/0ee3d16b377e8c6ec7afc7b7609f8803930747b5)] **deps-dev:** Bump the commitlint group with 1 update ([#258](https://github.com/flex-development/docast/issues/258))
- [[`483eb90`](https://github.com/flex-development/docast/commit/483eb906859d248ef116b6b99d68d35f6c47d01b)] **deps-dev:** Bump the commitlint group with 1 update ([#380](https://github.com/flex-development/docast/issues/380))
- [[`5f1f88d`](https://github.com/flex-development/docast/commit/5f1f88dd5ae6866931b6a1a24f1354a798564efe)] **deps-dev:** Bump the commitlint group with 1 update ([#384](https://github.com/flex-development/docast/issues/384))
- [[`18dd272`](https://github.com/flex-development/docast/commit/18dd272760ae47f0361a0ac1689e57fd518fd1bf)] **deps-dev:** Bump the commitlint group with 1 update ([#387](https://github.com/flex-development/docast/issues/387))
- [[`129c640`](https://github.com/flex-development/docast/commit/129c640e73b3f62ac7e2f7124841842384d3b445)] **deps-dev:** Bump the commitlint group with 2 updates ([#339](https://github.com/flex-development/docast/issues/339))
- [[`13b4610`](https://github.com/flex-development/docast/commit/13b4610808d12e25d18d98c38bb6a9db356a53f2)] **deps-dev:** Bump the commitlint group with 2 updates ([#369](https://github.com/flex-development/docast/issues/369))
- [[`f930fe5`](https://github.com/flex-development/docast/commit/f930fe55b23237b514f0881cb4bd5121aeb5c0c6)] **deps-dev:** Bump the commitlint group with 2 updates ([#626](https://github.com/flex-development/docast/issues/626))
- [[`f06bb69`](https://github.com/flex-development/docast/commit/f06bb696760bcdafe436fba9553d2bf4bbd17bcf)] **deps-dev:** Bump the commitlint group with 2 updates ([#859](https://github.com/flex-development/docast/issues/859))
- [[`ead53b9`](https://github.com/flex-development/docast/commit/ead53b9b3cb2313801c3f6cc36c027c5d4bc318b)] **deps-dev:** Bump the commitlint group with 2 updates ([#863](https://github.com/flex-development/docast/issues/863))
- [[`bb2b0e2`](https://github.com/flex-development/docast/commit/bb2b0e2f25090f24e0d941c7cd2901deca7191c7)] **deps-dev:** Bump the commitlint group with 2 updates ([#867](https://github.com/flex-development/docast/issues/867))
- [[`8c46736`](https://github.com/flex-development/docast/commit/8c4673601019d229ce96d468b828b234411f6bfb)] **deps-dev:** Bump the conventional-changelog group with 5 updates ([#225](https://github.com/flex-development/docast/issues/225))
- [[`4304df3`](https://github.com/flex-development/docast/commit/4304df357890fa54931be777e4db65783a3d4589)] **deps-dev:** Bump the eslint group across 1 directory with 2 updates ([#778](https://github.com/flex-development/docast/issues/778))
- [[`6367684`](https://github.com/flex-development/docast/commit/6367684ae270b155aec08ed3f1537e1b51ead13d)] **deps-dev:** Bump the eslint group with 1 update ([#364](https://github.com/flex-development/docast/issues/364))
- [[`dd9a5fd`](https://github.com/flex-development/docast/commit/dd9a5fdb6f22fefcfe159a177caa07eeb19a59ff)] **deps-dev:** bump the eslint group with 2 updates
- [[`18e3fc7`](https://github.com/flex-development/docast/commit/18e3fc7ceb9f6fe219f765b2dd144b782279bffa)] **deps-dev:** Bump the eslint group with 2 updates ([#563](https://github.com/flex-development/docast/issues/563))
- [[`f198693`](https://github.com/flex-development/docast/commit/f19869399934ae31a1f34883a91a3754c5a5402c)] **deps-dev:** Bump the eslint group with 2 updates ([#593](https://github.com/flex-development/docast/issues/593))
- [[`58c9a50`](https://github.com/flex-development/docast/commit/58c9a50e0b90cf509f7b0c832b4e285023e5db82)] **deps-dev:** Bump the eslint group with 2 updates ([#606](https://github.com/flex-development/docast/issues/606))
- [[`b439e2f`](https://github.com/flex-development/docast/commit/b439e2f0613e185c79dfde2c9ba3fe7b106579ea)] **deps-dev:** Bump the eslint group with 2 updates ([#619](https://github.com/flex-development/docast/issues/619))
- [[`72fdca3`](https://github.com/flex-development/docast/commit/72fdca3cf508b0ec52a10b069ceefe8610bff234)] **deps-dev:** Bump the eslint group with 2 updates ([#638](https://github.com/flex-development/docast/issues/638))
- [[`6333d8a`](https://github.com/flex-development/docast/commit/6333d8aa4d0a6275906709f65c03d773e4f5f632)] **deps-dev:** Bump the eslint group with 2 updates ([#641](https://github.com/flex-development/docast/issues/641))
- [[`31c8352`](https://github.com/flex-development/docast/commit/31c83524009a311899cfefa24d3ca038c10e0a91)] **deps-dev:** bump the eslint group with 2 updates ([#653](https://github.com/flex-development/docast/issues/653))
- [[`ebfa76c`](https://github.com/flex-development/docast/commit/ebfa76ce901983fa7cc581a9d2ee76d141e603e7)] **deps-dev:** bump the eslint group with 2 updates ([#675](https://github.com/flex-development/docast/issues/675))
- [[`0329ecb`](https://github.com/flex-development/docast/commit/0329ecb13e618e57378f863e2efbb25d96c316b0)] **deps-dev:** bump the eslint group with 2 updates ([#691](https://github.com/flex-development/docast/issues/691))
- [[`54c2a8b`](https://github.com/flex-development/docast/commit/54c2a8b2471f929f88cfb5bd7e9ee94edaec774c)] **deps-dev:** Bump the eslint group with 2 updates ([#729](https://github.com/flex-development/docast/issues/729))
- [[`9650507`](https://github.com/flex-development/docast/commit/965050784a63825e36d6333f2a44cc6065af230c)] **deps-dev:** Bump the eslint group with 2 updates ([#745](https://github.com/flex-development/docast/issues/745))
- [[`e1488a1`](https://github.com/flex-development/docast/commit/e1488a1071f86416eecb3136c6ac013a6ec7209b)] **deps-dev:** Bump the remark group with 63 updates ([#731](https://github.com/flex-development/docast/issues/731))
- [[`5511dae`](https://github.com/flex-development/docast/commit/5511dae043194071ce3e1a341b134c224f926da2)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#235](https://github.com/flex-development/docast/issues/235))
- [[`c7f6edd`](https://github.com/flex-development/docast/commit/c7f6eddec25859849ef1ae86d0b033dcd25bd8eb)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#248](https://github.com/flex-development/docast/issues/248))
- [[`9c190f1`](https://github.com/flex-development/docast/commit/9c190f1d2ce85e0759ff8bfaf3b0590bf069f792)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#267](https://github.com/flex-development/docast/issues/267))
- [[`576d207`](https://github.com/flex-development/docast/commit/576d20768ee1904d8ae15fe970c0aa8d1a98ffec)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#292](https://github.com/flex-development/docast/issues/292))
- [[`48d9433`](https://github.com/flex-development/docast/commit/48d943345ecd6e23a2beae72b7d15d4bfdf18093)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#300](https://github.com/flex-development/docast/issues/300))
- [[`c809203`](https://github.com/flex-development/docast/commit/c809203ff03b9f2a62776b3b9d9900ee89cf838b)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#322](https://github.com/flex-development/docast/issues/322))
- [[`2d1db28`](https://github.com/flex-development/docast/commit/2d1db28bf0c1cdb3231e1729db25c5c9ea5e310e)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#340](https://github.com/flex-development/docast/issues/340))
- [[`b80d3db`](https://github.com/flex-development/docast/commit/b80d3db6469e5f35dd1bb9b38b9eb3ec4205f87e)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#354](https://github.com/flex-development/docast/issues/354))
- [[`a1c8d98`](https://github.com/flex-development/docast/commit/a1c8d98c6bc778fdf39b6f0f3e5968ed46966647)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#366](https://github.com/flex-development/docast/issues/366))
- [[`62706b4`](https://github.com/flex-development/docast/commit/62706b44d62d54bfde46b52fda305283d48cacc3)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#373](https://github.com/flex-development/docast/issues/373))
- [[`8e2a161`](https://github.com/flex-development/docast/commit/8e2a161ec5bea6cf389585a232a9ca62e9ab74c7)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#381](https://github.com/flex-development/docast/issues/381))
- [[`be9b78e`](https://github.com/flex-development/docast/commit/be9b78ea9ebda57ba24d46573770a03ce2628c36)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#388](https://github.com/flex-development/docast/issues/388))
- [[`65de7ea`](https://github.com/flex-development/docast/commit/65de7eab091c4fcf944e21e762cbc0a5b506060d)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#399](https://github.com/flex-development/docast/issues/399))
- [[`dd8ed3a`](https://github.com/flex-development/docast/commit/dd8ed3ad6c800729e26b028cbd940d8a440c7243)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#405](https://github.com/flex-development/docast/issues/405))
- [[`2f0c922`](https://github.com/flex-development/docast/commit/2f0c9223b0e59ac967bcc3d1d85ffbdba046355b)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#417](https://github.com/flex-development/docast/issues/417))
- [[`d9edba7`](https://github.com/flex-development/docast/commit/d9edba7e5b2f034061c2811bc9d2248ddd0cbbd3)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#426](https://github.com/flex-development/docast/issues/426))
- [[`fbed39e`](https://github.com/flex-development/docast/commit/fbed39e507fb839a0a55eba2d0e05bad3f432d09)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#437](https://github.com/flex-development/docast/issues/437))
- [[`cff621e`](https://github.com/flex-development/docast/commit/cff621e97cf1fb7391150491a4f6a271500fd4e9)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#444](https://github.com/flex-development/docast/issues/444))
- [[`dab429c`](https://github.com/flex-development/docast/commit/dab429cc25311eff0ecd1b471b471c2f2b0a8c38)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#461](https://github.com/flex-development/docast/issues/461))
- [[`86608ec`](https://github.com/flex-development/docast/commit/86608ec5b29d993a4253d6fa01a65f642cde9a02)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#466](https://github.com/flex-development/docast/issues/466))
- [[`7956286`](https://github.com/flex-development/docast/commit/79562867f5fbe5681cbee21028242bc7cf5c92c1)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#476](https://github.com/flex-development/docast/issues/476))
- [[`feb4a60`](https://github.com/flex-development/docast/commit/feb4a6051142554efb02dae432b9d8a292f3577c)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#486](https://github.com/flex-development/docast/issues/486))
- [[`90638bf`](https://github.com/flex-development/docast/commit/90638bfdaf3e791265a0a2f3f5da2d817fc5bd46)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#494](https://github.com/flex-development/docast/issues/494))
- [[`8631eca`](https://github.com/flex-development/docast/commit/8631eca3f133c946a12eae2116ce44b5565beb84)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#506](https://github.com/flex-development/docast/issues/506))
- [[`cc6ab8f`](https://github.com/flex-development/docast/commit/cc6ab8ffd5f70cac25e5b8e2d14721a61d907f1f)] **deps-dev:** bump the typescript-eslint group with 3 updates
- [[`ecbc2f0`](https://github.com/flex-development/docast/commit/ecbc2f0910467e5bb7db6a95b7375afcb8f32f20)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#543](https://github.com/flex-development/docast/issues/543))
- [[`c73b153`](https://github.com/flex-development/docast/commit/c73b153ea5a0a0c1150fa1764fb8325f39d4970f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#548](https://github.com/flex-development/docast/issues/548))
- [[`683ec8b`](https://github.com/flex-development/docast/commit/683ec8b846f25bf52ba3caedaf95bca73e072b8e)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#550](https://github.com/flex-development/docast/issues/550))
- [[`f0aa05a`](https://github.com/flex-development/docast/commit/f0aa05a0521480a84c28e36598ba5137bf57bbf2)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#553](https://github.com/flex-development/docast/issues/553))
- [[`df6792e`](https://github.com/flex-development/docast/commit/df6792ef77268a45dbfe8375f15281a8bb5f03e7)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#557](https://github.com/flex-development/docast/issues/557))
- [[`180bc93`](https://github.com/flex-development/docast/commit/180bc930309e7eab311d97deefd6d6d652c25c5f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#559](https://github.com/flex-development/docast/issues/559))
- [[`18070b5`](https://github.com/flex-development/docast/commit/18070b5388982bca2080f6a0b26fef47685b2546)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#564](https://github.com/flex-development/docast/issues/564))
- [[`c45c935`](https://github.com/flex-development/docast/commit/c45c935299a82eb06f9adb269fb82244d94f5d66)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#567](https://github.com/flex-development/docast/issues/567))
- [[`bc529bb`](https://github.com/flex-development/docast/commit/bc529bbf7b92528f90a7681a6a04515aa67ea8c5)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#571](https://github.com/flex-development/docast/issues/571))
- [[`54326d6`](https://github.com/flex-development/docast/commit/54326d624330355e62bcc84c57d5ff1d6507cc16)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#573](https://github.com/flex-development/docast/issues/573))
- [[`d74f7e4`](https://github.com/flex-development/docast/commit/d74f7e4548f7dfb721b17d8e99532ef15606d31c)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#584](https://github.com/flex-development/docast/issues/584))
- [[`c7e68bf`](https://github.com/flex-development/docast/commit/c7e68bf57b2ab5b3293126ef952e572e1e473920)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#597](https://github.com/flex-development/docast/issues/597))
- [[`41c2fe2`](https://github.com/flex-development/docast/commit/41c2fe271dfd23109804984a2184ddf353ef0c1d)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#603](https://github.com/flex-development/docast/issues/603))
- [[`33a9756`](https://github.com/flex-development/docast/commit/33a97569ee60d760cad4cd51607678e9d4439a43)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#608](https://github.com/flex-development/docast/issues/608))
- [[`0a13d2b`](https://github.com/flex-development/docast/commit/0a13d2b70113bc6750da39f103e7251a297b2d8b)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#615](https://github.com/flex-development/docast/issues/615))
- [[`e0c6d4d`](https://github.com/flex-development/docast/commit/e0c6d4dc78ae31528bc48fb836a5f0b36dc1701f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#621](https://github.com/flex-development/docast/issues/621))
- [[`e6a8520`](https://github.com/flex-development/docast/commit/e6a85202461c4ef2d28c69159edad45b8a3685b7)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#631](https://github.com/flex-development/docast/issues/631))
- [[`0bdc373`](https://github.com/flex-development/docast/commit/0bdc373dbfb27420044c012eb2672d4b6b572db7)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#642](https://github.com/flex-development/docast/issues/642))
- [[`dc3a263`](https://github.com/flex-development/docast/commit/dc3a26372d14c2bfbc33928d6aac72830d11d6fb)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#646](https://github.com/flex-development/docast/issues/646))
- [[`66f53f0`](https://github.com/flex-development/docast/commit/66f53f09fa1b2b8e8afdf229e8cc769974827120)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#656](https://github.com/flex-development/docast/issues/656))
- [[`0151aa5`](https://github.com/flex-development/docast/commit/0151aa5544e49a55532751f4dc8fad4cc9abc773)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#668](https://github.com/flex-development/docast/issues/668))
- [[`eec93e4`](https://github.com/flex-development/docast/commit/eec93e403cdbb401182ff72f587885f8b196c898)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#672](https://github.com/flex-development/docast/issues/672))
- [[`eabbd47`](https://github.com/flex-development/docast/commit/eabbd47dc0fd128f92ab0f3c07e815f6670447cb)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#677](https://github.com/flex-development/docast/issues/677))
- [[`8a9a23d`](https://github.com/flex-development/docast/commit/8a9a23d153e1ef2808aa46099aca51b9ac18625d)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#684](https://github.com/flex-development/docast/issues/684))
- [[`f686088`](https://github.com/flex-development/docast/commit/f686088281bca30ec268dd79d1fe960a8f024b74)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#686](https://github.com/flex-development/docast/issues/686))
- [[`b8bc99c`](https://github.com/flex-development/docast/commit/b8bc99c21200150fdf286f37d23cd46ef4adcbed)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#693](https://github.com/flex-development/docast/issues/693))
- [[`30b5dc0`](https://github.com/flex-development/docast/commit/30b5dc0b734da3fbf0a82507013c7d62bafda0bb)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#718](https://github.com/flex-development/docast/issues/718))
- [[`c5fdaa6`](https://github.com/flex-development/docast/commit/c5fdaa6e11091f4ed0757cbf519ba94cb35fe8a4)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#722](https://github.com/flex-development/docast/issues/722))
- [[`f545d9d`](https://github.com/flex-development/docast/commit/f545d9dc499d2497d86159619445ec5e81218358)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#732](https://github.com/flex-development/docast/issues/732))
- [[`75156aa`](https://github.com/flex-development/docast/commit/75156aaccf991799530b2d3e48d61df0db79b285)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#741](https://github.com/flex-development/docast/issues/741))
- [[`e25e6c9`](https://github.com/flex-development/docast/commit/e25e6c9c69d577c008a4ca7e678de48bacd32654)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#748](https://github.com/flex-development/docast/issues/748))
- [[`77d3c7a`](https://github.com/flex-development/docast/commit/77d3c7a8ffb544e6102bea9c2f0d657712aecba3)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#755](https://github.com/flex-development/docast/issues/755))
- [[`ff79013`](https://github.com/flex-development/docast/commit/ff79013eba11671ac887ba127d3bd620e9b1f350)] **deps-dev:** Bump the vitest group with 1 update ([#237](https://github.com/flex-development/docast/issues/237))
- [[`7eee182`](https://github.com/flex-development/docast/commit/7eee1822ef4f6478f9cbab19ecb333d74338d4a0)] **deps-dev:** Bump the vitest group with 1 update ([#351](https://github.com/flex-development/docast/issues/351))
- [[`41cb448`](https://github.com/flex-development/docast/commit/41cb448625c1172e146fb1c5db6bcc64acc4e99d)] **deps-dev:** Bump the vitest group with 1 update ([#358](https://github.com/flex-development/docast/issues/358))
- [[`c0ed007`](https://github.com/flex-development/docast/commit/c0ed0071521b7d04f1dbf44a8c9562848db2936f)] **deps-dev:** Bump the vitest group with 1 update ([#386](https://github.com/flex-development/docast/issues/386))
- [[`26e9ed2`](https://github.com/flex-development/docast/commit/26e9ed210ee35dea1a8a73d1195052a39646c708)] **deps-dev:** bump the vitest group with 2 updates ([#719](https://github.com/flex-development/docast/issues/719))
- [[`340ce8a`](https://github.com/flex-development/docast/commit/340ce8a2dd5ee178d62da053c6bce6efa136e293)] **deps-dev:** bump the vitest group with 2 updates ([#720](https://github.com/flex-development/docast/issues/720))
- [[`87c1195`](https://github.com/flex-development/docast/commit/87c11956e19c8ee02a19f7f4824159130ff5be34)] **deps-dev:** bump the vitest group with 2 updates ([#724](https://github.com/flex-development/docast/issues/724))
- [[`bf2cb0c`](https://github.com/flex-development/docast/commit/bf2cb0c4ec3eeda5c157e18880947d5a1a5e80dd)] **deps-dev:** bump the vitest group with 2 updates ([#726](https://github.com/flex-development/docast/issues/726))
- [[`7e145f9`](https://github.com/flex-development/docast/commit/7e145f9cf3029108c6b62d4497271cf2f7124413)] **deps-dev:** Bump the vitest group with 2 updates ([#742](https://github.com/flex-development/docast/issues/742))
- [[`15873ce`](https://github.com/flex-development/docast/commit/15873cea3eadc7467bbb9c7ffd30092349817b6f)] **deps-dev:** Bump the vitest group with 2 updates ([#758](https://github.com/flex-development/docast/issues/758))
- [[`0cac5bb`](https://github.com/flex-development/docast/commit/0cac5bbddd238fbdc1063a1f6a5a33952d6d8c3d)] **deps-dev:** Bump the vitest group with 3 updates ([#864](https://github.com/flex-development/docast/issues/864))
- [[`732dc18`](https://github.com/flex-development/docast/commit/732dc18b86d4fa81f1c30717172cd6a4aa78e63a)] **deps-dev:** Bump the vitest group with 3 updates ([#873](https://github.com/flex-development/docast/issues/873))
- [[`7290d8a`](https://github.com/flex-development/docast/commit/7290d8a956b7bd160b06e59914b0af52edb53ceb)] **deps-dev:** Bump the vitest group with 3 updates ([#876](https://github.com/flex-development/docast/issues/876))
- [[`feab41f`](https://github.com/flex-development/docast/commit/feab41fb06724e32560ad9c3bf815cfe1bd87c51)] **deps-dev:** Bump the vitest group with 3 updates ([#885](https://github.com/flex-development/docast/issues/885))
- [[`6cd6f1e`](https://github.com/flex-development/docast/commit/6cd6f1e8a234ccbaa76914e2d29b2170b133ddcf)] **deps-dev:** Bump the vitest group with 3 updates ([#886](https://github.com/flex-development/docast/issues/886))
- [[`44e94b5`](https://github.com/flex-development/docast/commit/44e94b539edac3b90dc5094c232d2c8b6c46f72a)] **deps-dev:** Bump the vitest group with 3 updates ([#895](https://github.com/flex-development/docast/issues/895))
- [[`c4ff502`](https://github.com/flex-development/docast/commit/c4ff502752888321d4771cdfe47a1243ef6daefe)] **deps-dev:** Bump the vitest group with 3 updates ([#942](https://github.com/flex-development/docast/issues/942))
- [[`c87a178`](https://github.com/flex-development/docast/commit/c87a1786eaf3157884b468bd0f1df556d9579766)] **deps-dev:** Bump the vitest group with 3 updates ([#969](https://github.com/flex-development/docast/issues/969))
- [[`8bae009`](https://github.com/flex-development/docast/commit/8bae00901fb47b211af068d55c023e4084e1c147)] **deps-dev:** Bump trash-cli from 5.0.0 to 6.0.0 ([#576](https://github.com/flex-development/docast/issues/576))
- [[`6a385b5`](https://github.com/flex-development/docast/commit/6a385b582941e7718142bfecc9be3dcf673c8b32)] **deps-dev:** bump typescript from 4.9.1-beta to 4.9.3
- [[`0d446a1`](https://github.com/flex-development/docast/commit/0d446a1a4b0ec1186b63dc6d4e5e4caaa683cd8f)] **deps-dev:** bump typescript from 5.3.3 to 5.4.0-beta
- [[`b1756f9`](https://github.com/flex-development/docast/commit/b1756f9455cd20d34abf4c2c3f94ca6ddcb81315)] **deps-dev:** bump typescript from 5.4.0-beta to 5.4.5
- [[`68fa183`](https://github.com/flex-development/docast/commit/68fa18369de9c2e9d5958c1c70281524827b60ee)] **deps-dev:** bump typescript from 5.4.5 to 5.5.3
- [[`d6e57c0`](https://github.com/flex-development/docast/commit/d6e57c09841c56fdd1eee1ba475d52da135d0320)] **deps-dev:** Bump typescript from 5.9.3 to 6.0.2 ([#874](https://github.com/flex-development/docast/issues/874))
- [[`27d9582`](https://github.com/flex-development/docast/commit/27d95825cb9177792ebc521b8f21d88bfe01f402)] **deps-dev:** Bump typescript from 6.0.2 to 6.0.3 ([#891](https://github.com/flex-development/docast/issues/891))
- [[`594ca13`](https://github.com/flex-development/docast/commit/594ca13450100cb244b6d31fc5f6d1e37cfb191c)] **deps-dev:** Bump vite from 4.1.4 to 4.2.0 ([#55](https://github.com/flex-development/docast/issues/55))
- [[`b47b37c`](https://github.com/flex-development/docast/commit/b47b37cf4b19ec816c8afed317dafc927c8609c0)] **deps-dev:** Bump vite from 4.2.0 to 4.2.1 ([#72](https://github.com/flex-development/docast/issues/72))
- [[`35482e6`](https://github.com/flex-development/docast/commit/35482e6ecc56e714f90141b4480377891a3293a5)] **deps-dev:** Bump vite from 4.2.1 to 4.2.2 ([#129](https://github.com/flex-development/docast/issues/129))
- [[`7a03cf8`](https://github.com/flex-development/docast/commit/7a03cf808fb043f7527501d9b8846acc15486b34)] **deps-dev:** Bump vite from 4.2.2 to 4.3.0 ([#131](https://github.com/flex-development/docast/issues/131))
- [[`f917c72`](https://github.com/flex-development/docast/commit/f917c72563075c2decd7fc23358a611c17429d8d)] **deps-dev:** Bump vite from 4.3.0 to 4.3.1 ([#132](https://github.com/flex-development/docast/issues/132))
- [[`5144bf1`](https://github.com/flex-development/docast/commit/5144bf15f493bd8d006f93c91f7f79b7580e35e1)] **deps-dev:** Bump vite from 4.3.1 to 4.3.2 ([#139](https://github.com/flex-development/docast/issues/139))
- [[`b9398b0`](https://github.com/flex-development/docast/commit/b9398b07c9693a9252b0c77e0adf250d6e6cafb7)] **deps-dev:** Bump vite from 4.3.2 to 4.3.4 ([#145](https://github.com/flex-development/docast/issues/145))
- [[`f6a4dc8`](https://github.com/flex-development/docast/commit/f6a4dc89685f2c00f77c385712442a10166a2add)] **deps-dev:** Bump vite from 4.3.4 to 4.3.5 ([#160](https://github.com/flex-development/docast/issues/160))
- [[`91a47cb`](https://github.com/flex-development/docast/commit/91a47cb6bd754af6076ef3c74f20ab47bab4a4f7)] **deps-dev:** Bump vite from 4.3.5 to 4.3.6 ([#171](https://github.com/flex-development/docast/issues/171))
- [[`8428e12`](https://github.com/flex-development/docast/commit/8428e124adff0961b57d957157cf450594c28366)] **deps-dev:** Bump vite from 4.3.6 to 4.3.7 ([#173](https://github.com/flex-development/docast/issues/173))
- [[`0c5baa0`](https://github.com/flex-development/docast/commit/0c5baa0b7301016afed4ced907e4607436ae5c14)] **deps-dev:** Bump vite from 4.3.7 to 4.3.8 ([#177](https://github.com/flex-development/docast/issues/177))
- [[`19df7aa`](https://github.com/flex-development/docast/commit/19df7aaeb6705dcb8e9d54bf72c8b2f9fe798738)] **deps-dev:** Bump vite from 4.3.8 to 4.3.9 ([#193](https://github.com/flex-development/docast/issues/193))
- [[`2ad5015`](https://github.com/flex-development/docast/commit/2ad5015401f1da65f9716e211b7de6cceae4cac9)] **deps-dev:** Bump vite from 4.4.7 to 4.4.8 ([#239](https://github.com/flex-development/docast/issues/239))
- [[`bd61d10`](https://github.com/flex-development/docast/commit/bd61d102f82621c318f86ff04d2b0e7c450bfcec)] **deps-dev:** Bump vite from 4.4.8 to 4.4.9 ([#251](https://github.com/flex-development/docast/issues/251))
- [[`144bd25`](https://github.com/flex-development/docast/commit/144bd250324e72d39d3b584dff461dddc0bcacc9)] **deps-dev:** Bump vite from 5.0.12 to 5.1.0 ([#335](https://github.com/flex-development/docast/issues/335))
- [[`746899d`](https://github.com/flex-development/docast/commit/746899d86df76864581e8b8f002c89a9455e374e)] **deps-dev:** Bump vite from 5.1.0 to 5.1.1 ([#338](https://github.com/flex-development/docast/issues/338))
- [[`1760415`](https://github.com/flex-development/docast/commit/1760415b3808f2da76f74c493b34cdea274909d7)] **deps-dev:** Bump vite from 5.1.1 to 5.1.2 ([#345](https://github.com/flex-development/docast/issues/345))
- [[`b41dfc2`](https://github.com/flex-development/docast/commit/b41dfc23f056535195c76e16452982664ce50ceb)] **deps-dev:** bump vite from 5.1.2 to 5.1.3
- [[`761dbf8`](https://github.com/flex-development/docast/commit/761dbf80ac106e7779cc206e10e91de012f054ce)] **deps-dev:** Bump vite from 5.1.3 to 5.1.4 ([#361](https://github.com/flex-development/docast/issues/361))
- [[`e0a6331`](https://github.com/flex-development/docast/commit/e0a6331d294bb09983dcf00ed267053378448db2)] **deps-dev:** Bump vite from 5.1.4 to 5.1.5 ([#374](https://github.com/flex-development/docast/issues/374))
- [[`c123a62`](https://github.com/flex-development/docast/commit/c123a62e697a90fd2536b513d8994cf2ef26dfe5)] **deps-dev:** Bump vite from 5.1.5 to 5.1.6 ([#382](https://github.com/flex-development/docast/issues/382))
- [[`6e87997`](https://github.com/flex-development/docast/commit/6e879979baf2db95a9ba9992f78fa41c1005f753)] **deps-dev:** Bump vite from 5.1.6 to 5.2.2 ([#394](https://github.com/flex-development/docast/issues/394))
- [[`14b1653`](https://github.com/flex-development/docast/commit/14b165337e0c095c8263972101ef46734a9114ec)] **deps-dev:** Bump vite from 5.2.10 to 5.2.11 ([#448](https://github.com/flex-development/docast/issues/448))
- [[`d103271`](https://github.com/flex-development/docast/commit/d1032710e580bebcff5cd8483d96e6c1b74c61b5)] **deps-dev:** Bump vite from 5.2.11 to 5.2.12 ([#480](https://github.com/flex-development/docast/issues/480))
- [[`06c56ea`](https://github.com/flex-development/docast/commit/06c56ea5f28ebc4904f1b5ca65460298792f80f6)] **deps-dev:** Bump vite from 5.2.12 to 5.2.13 ([#491](https://github.com/flex-development/docast/issues/491))
- [[`8a86b76`](https://github.com/flex-development/docast/commit/8a86b76f43943428b11aa037e4401094b1fa1717)] **deps-dev:** Bump vite from 5.2.13 to 5.3.0 ([#501](https://github.com/flex-development/docast/issues/501))
- [[`ad06ed6`](https://github.com/flex-development/docast/commit/ad06ed69f6043c08c4eaad06bb331ea09a962f31)] **deps-dev:** Bump vite from 5.2.2 to 5.2.6 ([#397](https://github.com/flex-development/docast/issues/397))
- [[`f92eec7`](https://github.com/flex-development/docast/commit/f92eec77923faedff0df8fd23ba5690cc98a7aaa)] **deps-dev:** Bump vite from 5.2.6 to 5.2.7 ([#403](https://github.com/flex-development/docast/issues/403))
- [[`46a0723`](https://github.com/flex-development/docast/commit/46a0723d2edbb54a5becc57980a4c4a227c1a3e4)] **deps-dev:** Bump vite from 5.2.7 to 5.2.8 ([#409](https://github.com/flex-development/docast/issues/409))
- [[`949085f`](https://github.com/flex-development/docast/commit/949085f9f502c34d3ece64ab5527493c147d4c0c)] **deps-dev:** Bump vite from 5.2.8 to 5.2.9 ([#427](https://github.com/flex-development/docast/issues/427))
- [[`5e9a2cf`](https://github.com/flex-development/docast/commit/5e9a2cf9109fce0fec21d0ba2cfab74f2cf0da7c)] **deps-dev:** Bump vite from 5.2.9 to 5.2.10 ([#434](https://github.com/flex-development/docast/issues/434))
- [[`1e3a6a4`](https://github.com/flex-development/docast/commit/1e3a6a4e9b61bde952ad46e147df289a885c5fb8)] **deps-dev:** Bump vite from 5.3.0 to 5.3.1 ([#505](https://github.com/flex-development/docast/issues/505))
- [[`e9dc0f5`](https://github.com/flex-development/docast/commit/e9dc0f569203f3b17faa0b4d5663b3d1435a1172)] **deps-dev:** Bump vite from 5.3.1 to 5.3.2 ([#517](https://github.com/flex-development/docast/issues/517))
- [[`9c6bdfd`](https://github.com/flex-development/docast/commit/9c6bdfdea388172e6be4781c9de4be254dc6a00c)] **deps-dev:** Bump vite from 5.3.2 to 5.3.3 ([#527](https://github.com/flex-development/docast/issues/527))
- [[`38abcf4`](https://github.com/flex-development/docast/commit/38abcf40f569b2b4aeadd522d732b4660ff46bfc)] **deps-dev:** Bump vite from 8.3.4 to 8.3.5 ([#953](https://github.com/flex-development/docast/issues/953))
- [[`9711e1e`](https://github.com/flex-development/docast/commit/9711e1e5a61fb04b0ac84251b66d343fefb7d5c4)] **deps-dev:** Bump vite from 8.3.5 to 8.3.7 ([#983](https://github.com/flex-development/docast/issues/983))
- [[`0274e3d`](https://github.com/flex-development/docast/commit/0274e3d663e352c1e2c60a42d15d80c7c9ab8e51)] **deps-dev:** Bump vite-tsconfig-paths from 4.0.5 to 4.0.7 ([#48](https://github.com/flex-development/docast/issues/48))
- [[`51d44c1`](https://github.com/flex-development/docast/commit/51d44c1a96d939947ddf3a2944430f38ee79efbb)] **deps-dev:** Bump vite-tsconfig-paths from 4.0.9 to 4.1.0 ([#111](https://github.com/flex-development/docast/issues/111))
- [[`af2acf1`](https://github.com/flex-development/docast/commit/af2acf1b7d0a41bb6d14aeaa451bcab138c0fe47)] **deps-dev:** Bump vite-tsconfig-paths from 4.1.0 to 4.2.0 ([#119](https://github.com/flex-development/docast/issues/119))
- [[`4749a98`](https://github.com/flex-development/docast/commit/4749a9829e7c266a9f5271e92a1a4efff341acbe)] **deps-dev:** Bump vite-tsconfig-paths from 4.2.3 to 4.3.1 ([#317](https://github.com/flex-development/docast/issues/317))
- [[`3bd29e6`](https://github.com/flex-development/docast/commit/3bd29e66fce22f8fa86ca39f96569344dbdb54d5)] **deps-dev:** Bump vitest from 0.29.2 to 0.29.3 ([#52](https://github.com/flex-development/docast/issues/52))
- [[`3a1e256`](https://github.com/flex-development/docast/commit/3a1e256579b0a58b1b2c1b66e1e510515ae9a0a9)] **deps-dev:** Bump vitest from 0.29.3 to 0.29.7 ([#70](https://github.com/flex-development/docast/issues/70))
- [[`a7d5cec`](https://github.com/flex-development/docast/commit/a7d5cec125605159fe0c5d88ad24febf66345f95)] **deps-dev:** Bump vitest from 0.29.7 to 0.29.8 ([#91](https://github.com/flex-development/docast/issues/91))
- [[`49310fc`](https://github.com/flex-development/docast/commit/49310fc88ac347104c825cfae9af78eaf402c77a)] **deps-dev:** Bump vitest from 0.30.0 to 0.30.1 ([#114](https://github.com/flex-development/docast/issues/114))
- [[`0eec2cd`](https://github.com/flex-development/docast/commit/0eec2cdf821e04311d856f86405ad7fa324c1029)] **deps-dev:** Bump vitest from 0.30.1 to 0.31.0 ([#146](https://github.com/flex-development/docast/issues/146))
- [[`4040e9a`](https://github.com/flex-development/docast/commit/4040e9a2dc03d9c5c9204cfad4b822a3b8ae5ca8)] **deps-dev:** Bump vitest from 0.31.0 to 0.31.1 ([#174](https://github.com/flex-development/docast/issues/174))
- [[`7362905`](https://github.com/flex-development/docast/commit/73629057ad28a32001a5b17268fec73d084ca09c)] **deps-dev:** Bump vitest from 1.5.0 to 1.5.1 in the vitest group ([#442](https://github.com/flex-development/docast/issues/442))
- [[`7ea5077`](https://github.com/flex-development/docast/commit/7ea50779796928e5b92eb106613002b6c89a1ef6)] **deps-dev:** Bump vitest from 1.5.1 to 1.5.2 in the vitest group ([#443](https://github.com/flex-development/docast/issues/443))
- [[`b7669dd`](https://github.com/flex-development/docast/commit/b7669ddd41e166ca42dc611005662ef28ebf77c9)] **deps-dev:** Bump vitest from 1.5.2 to 1.5.3 in the vitest group ([#445](https://github.com/flex-development/docast/issues/445))
- [[`8c55499`](https://github.com/flex-development/docast/commit/8c554999f2d273d53fdc8686ebcd4b7ab7520eb3)] **deps-dev:** Bump vitest from 1.5.3 to 1.6.0 in the vitest group ([#451](https://github.com/flex-development/docast/issues/451))
- [[`ab1f867`](https://github.com/flex-development/docast/commit/ab1f867641a6504a9e7b67ea18d625fbfea55190)] **deps-dev:** bump vitest from 1.6.0 to 2.0.0-beta.12
- [[`1143a1d`](https://github.com/flex-development/docast/commit/1143a1d276163992d595be5263bb408ad6b1a8f0)] **deps-dev:** bump vitest from 2.0.0-beta.12 to 2.0.2
- [[`5f4a701`](https://github.com/flex-development/docast/commit/5f4a7019edd88cf96fd362fc688ba95e01aab79c)] **deps-dev:** Bump vitest from 2.0.2 to 2.0.3 in the vitest group ([#545](https://github.com/flex-development/docast/issues/545))
- [[`4c8ea9f`](https://github.com/flex-development/docast/commit/4c8ea9fa432f7a1c7eeb60bf38e05f3ba4704d26)] **deps-dev:** Bump vitest from 2.0.3 to 2.0.4 in the vitest group ([#554](https://github.com/flex-development/docast/issues/554))
- [[`8146544`](https://github.com/flex-development/docast/commit/81465440fc15d216d1228ffc4508090196c3ade1)] **deps-dev:** Bump vitest from 2.0.4 to 2.0.5 in the vitest group ([#574](https://github.com/flex-development/docast/issues/574))
- [[`7c2e435`](https://github.com/flex-development/docast/commit/7c2e43539c0af9fa5bd8c81a547dae6ccf399ec4)] **deps-dev:** Bump vitest from 2.0.5 to 2.1.0 in the vitest group ([#628](https://github.com/flex-development/docast/issues/628))
- [[`d1e97a4`](https://github.com/flex-development/docast/commit/d1e97a43e2a8bf5fd7ee95bcf2d43e54c503d631)] **deps-dev:** Bump vitest from 2.1.0 to 2.1.1 in the vitest group ([#629](https://github.com/flex-development/docast/issues/629))
- [[`44fc2ab`](https://github.com/flex-development/docast/commit/44fc2ab38a6a90338689b8aaff9ff9553c8a41bc)] **deps-dev:** bump vitest from 2.1.1 to 2.1.2 in the vitest group ([#650](https://github.com/flex-development/docast/issues/650))
- [[`59d1445`](https://github.com/flex-development/docast/commit/59d14454700341e0a8a305279ff0f861803e27bd)] **deps-dev:** bump vitest from 2.1.2 to 2.1.3 in the vitest group ([#669](https://github.com/flex-development/docast/issues/669))
- [[`68e5dcb`](https://github.com/flex-development/docast/commit/68e5dcb0453ad13c15977f78168c44cc93cdd730)] **deps-dev:** Bump yaml-eslint-parser from 1.1.0 to 1.2.0 ([#36](https://github.com/flex-development/docast/issues/36))
- [[`b3dab21`](https://github.com/flex-development/docast/commit/b3dab21cb0eb8a404b3a7e2f25dbb05264a7ef21)] **deps-dev:** Bump yaml-eslint-parser from 1.2.0 to 1.2.2 ([#158](https://github.com/flex-development/docast/issues/158))
- [[`1c9b06d`](https://github.com/flex-development/docast/commit/1c9b06d9a8e21c4a2eda5294d23f260a89603463)] **deps-dev:** Bump yaml-eslint-parser from 1.2.2 to 1.2.3 ([#472](https://github.com/flex-development/docast/issues/472))
- [[`2d0a6d9`](https://github.com/flex-development/docast/commit/2d0a6d90d613852d8b5b128e5fbe976b60987f88)] **deps:** `peerDependencies` -> `dependencies`
- [[`17ec0c8`](https://github.com/flex-development/docast/commit/17ec0c80d4602f70b1cb305195cf38e904151c8b)] **deps:** add `@flex-development/tutils`
- [[`e97f282`](https://github.com/flex-development/docast/commit/e97f2825450514c30d2c4f0bced145a1887b6811)] **deps:** Bump @flex-development/docmark from 1.0.0-alpha.23 to 1.0.0-alpha.24 in the docmark group ([#957](https://github.com/flex-development/docast/issues/957))
- [[`01a8486`](https://github.com/flex-development/docast/commit/01a848615f538c951a8bb8553afd2ad3445d8448)] **deps:** bump @flex-development/tutils from 6.0.0-alpha.10 to 6.0.0-alpha.12
- [[`800cf9a`](https://github.com/flex-development/docast/commit/800cf9ac95f85f95eae1a22f6e9c1fbdaa4b60b6)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.12 to 6.0.0-alpha.13 ([#233](https://github.com/flex-development/docast/issues/233))
- [[`e018098`](https://github.com/flex-development/docast/commit/e0180983fb35cf56ed6ec8521dcea080b50e4b90)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.13 to 6.0.0-alpha.14 ([#236](https://github.com/flex-development/docast/issues/236))
- [[`78e605b`](https://github.com/flex-development/docast/commit/78e605b8998992067c2c39f5ec57b418b5e5c3ee)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.14 to 6.0.0-alpha.15 ([#244](https://github.com/flex-development/docast/issues/244))
- [[`00850fa`](https://github.com/flex-development/docast/commit/00850fa5c37c361affb4573bd56c3d9921f64a27)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.15 to 6.0.0-alpha.16 ([#249](https://github.com/flex-development/docast/issues/249))
- [[`a2241ed`](https://github.com/flex-development/docast/commit/a2241eda9a7d8f5c5a58672d63b194ddb296903e)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.16 to 6.0.0-alpha.18 ([#260](https://github.com/flex-development/docast/issues/260))
- [[`cee05f5`](https://github.com/flex-development/docast/commit/cee05f50cd1039f701f8e7a0fcaf54ffff5f0eea)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.18 to 6.0.0-alpha.19 ([#262](https://github.com/flex-development/docast/issues/262))
- [[`0813dcd`](https://github.com/flex-development/docast/commit/0813dcdf9c462d31fff6128f5058b75d6877d087)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.19 to 6.0.0-alpha.20 ([#265](https://github.com/flex-development/docast/issues/265))
- [[`a58bba7`](https://github.com/flex-development/docast/commit/a58bba7392477ed4d085976ccf3ca72d81a67d52)] **deps:** bump @flex-development/unist-util-types from 1.2.0 to 1.3.1
- [[`9a4b4bf`](https://github.com/flex-development/docast/commit/9a4b4bfcfdb25a42b3bccaca8431dd94638704c4)] **deps:** Bump @flex-development/unist-util-types from 1.3.1 to 1.4.0 in the flex-development group ([#450](https://github.com/flex-development/docast/issues/450))
- [[`c8e31d7`](https://github.com/flex-development/docast/commit/c8e31d798baf315542a78dc6cffa980488eebb23)] **deps:** Bump @flex-development/unist-util-types from 1.4.0 to 1.6.0 in the flex-development group ([#479](https://github.com/flex-development/docast/issues/479))
- [[`610052d`](https://github.com/flex-development/docast/commit/610052df2e77d6d28caea574d3ef03252c043662)] **deps:** Bump @flex-development/unist-util-types from 1.6.0 to 1.6.1 in the flex-development group ([#503](https://github.com/flex-development/docast/issues/503))
- [[`40ccc67`](https://github.com/flex-development/docast/commit/40ccc67b4e3551229564dbb3285287f15a833214)] **deps:** Bump @humanfs/node from 0.16.7 to 0.16.8 ([#927](https://github.com/flex-development/docast/issues/927))
- [[`99fce84`](https://github.com/flex-development/docast/commit/99fce84a47c0ae2d63dfa9cc0687b8a93797077f)] **deps:** bump @types/mdast from 4.0.3 to 4.0.4
- [[`e00fe4a`](https://github.com/flex-development/docast/commit/e00fe4a9d3b288794e1cbba372fa0d0f8e650e34)] **deps:** bump @types/unist from 3.0.2 to 3.0.3
- [[`195037f`](https://github.com/flex-development/docast/commit/195037ff73c4126ef73ce611d870dcb9b5f12780)] **deps:** Bump baseline-browser-mapping from 2.9.19 to 2.11.27 ([#923](https://github.com/flex-development/docast/issues/923))
- [[`61f32e2`](https://github.com/flex-development/docast/commit/61f32e2ff22414955b48556ce997b39b2e4edb62)] **deps:** Bump browserslist from 4.28.1 to 4.29.3 ([#926](https://github.com/flex-development/docast/issues/926))
- [[`49b1ed6`](https://github.com/flex-development/docast/commit/49b1ed626e03c9ea1ac082d52416ff54c8b2840b)] **deps:** Bump cross-spawn from 7.0.6 to 7.1.2 ([#978](https://github.com/flex-development/docast/issues/978))
- [[`bfe7daa`](https://github.com/flex-development/docast/commit/bfe7daa43c6603111f13656d796491b24e346657)] **deps:** Bump es-toolkit from 1.46.1 to 1.54.0 ([#986](https://github.com/flex-development/docast/issues/986))
- [[`1ad70d1`](https://github.com/flex-development/docast/commit/1ad70d122642fffb8500035809716ee488d0ffb2)] **deps:** Bump fast-uri from 3.1.0 to 3.1.8 ([#925](https://github.com/flex-development/docast/issues/925))
- [[`0a51596`](https://github.com/flex-development/docast/commit/0a515967f7136640fe29d871a602fb9fa66eef7c)] **deps:** Bump fast-uri from 3.1.8 to 3.1.9 ([#956](https://github.com/flex-development/docast/issues/956))
- [[`33e3daf`](https://github.com/flex-development/docast/commit/33e3dafbc18a695923a452d238d31d9d29d89f09)] **deps:** Bump ip from 2.0.0 to 2.0.1 ([#357](https://github.com/flex-development/docast/issues/357))
- [[`ca021a8`](https://github.com/flex-development/docast/commit/ca021a8d033b6aa0a8dbacf7e9aed2041113b7dc)] **deps:** Bump ip-address from 10.1.0 to 10.7.3 ([#924](https://github.com/flex-development/docast/issues/924))
- [[`5f515bf`](https://github.com/flex-development/docast/commit/5f515bf07eeaf768ecfc2eea26148055331e3f37)] **deps:** Bump ip-address from 10.7.3 to 10.7.4 ([#951](https://github.com/flex-development/docast/issues/951))
- [[`e572d60`](https://github.com/flex-development/docast/commit/e572d60c147e5d27bfe47496c68bca7c9488b670)] **deps:** Bump js-yaml from 4.1.0 to 4.1.1 ([#816](https://github.com/flex-development/docast/issues/816))
- [[`d7a4b2c`](https://github.com/flex-development/docast/commit/d7a4b2c39a38e03c43a7ae6b09c215e5e523aa52)] **deps:** Bump js-yaml from 4.3.2 to 4.3.3 ([#991](https://github.com/flex-development/docast/issues/991))
- [[`84b3384`](https://github.com/flex-development/docast/commit/84b3384f0f28169838617eec5f47da27f36ff77a)] **deps:** bump lodash from 4.17.21 to 4.17.23 ([#835](https://github.com/flex-development/docast/issues/835))
- [[`837a829`](https://github.com/flex-development/docast/commit/837a8294d15a88c731051bb4e25a9c791c1fd550)] **deps:** Bump lodash from 4.17.23 to 4.18.1 ([#880](https://github.com/flex-development/docast/issues/880))
- [[`3682508`](https://github.com/flex-development/docast/commit/36825088d9fc09c669336c2e747aabaf9d878e35)] **deps:** Bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([#821](https://github.com/flex-development/docast/issues/821))
- [[`b6e7e75`](https://github.com/flex-development/docast/commit/b6e7e75ee5fa590c7e02d6fd7f971115d7ee7f01)] **deps:** Bump micromatch from 4.0.7 to 4.0.8 ([#607](https://github.com/flex-development/docast/issues/607))
- [[`21a31b3`](https://github.com/flex-development/docast/commit/21a31b372a75903ed6042d588b8102f3f5b5e4be)] **deps:** Bump minimatch from 3.1.2 to 3.1.5 ([#856](https://github.com/flex-development/docast/issues/856))
- [[`251b926`](https://github.com/flex-development/docast/commit/251b926147d4de47c63387ae324c7f75cf8e8f00)] **deps:** Bump picomatch from 2.3.1 to 2.3.2 ([#875](https://github.com/flex-development/docast/issues/875))
- [[`c34a295`](https://github.com/flex-development/docast/commit/c34a2959a0c1ad1b982a3385f2e47ec6fac7f502)] **deps:** Bump postcss from 8.5.8 to 8.5.12 ([#897](https://github.com/flex-development/docast/issues/897))
- [[`517c5f5`](https://github.com/flex-development/docast/commit/517c5f50a1dc8b3a87dc8478e0681c77d41c9816)] **deps:** Bump rollup from 4.21.3 to 4.22.4 ([#640](https://github.com/flex-development/docast/issues/640))
- [[`3c13df8`](https://github.com/flex-development/docast/commit/3c13df81a5cee273096e93f1402730253eb2692a)] **deps:** Bump tar from 6.1.13 to 6.2.1 ([#418](https://github.com/flex-development/docast/issues/418))
- [[`d447f09`](https://github.com/flex-development/docast/commit/d447f094e65a263d78c79d98307d727444c5a897)] **deps:** Bump tar from 7.5.11 to 7.5.22 ([#917](https://github.com/flex-development/docast/issues/917))
- [[`ca7d4cb`](https://github.com/flex-development/docast/commit/ca7d4cb35eefe22c2121fd8568cedd4994d178bb)] **deps:** Bump tar from 7.5.7 to 7.5.9 ([#846](https://github.com/flex-development/docast/issues/846))
- [[`55dc3c5`](https://github.com/flex-development/docast/commit/55dc3c5b6a576f27089e3718d8b632638752cd71)] **deps:** Bump tar from 7.5.9 to 7.5.11 ([#862](https://github.com/flex-development/docast/issues/862))
- [[`131e220`](https://github.com/flex-development/docast/commit/131e22024520b113528c598c6840b29d0d4ad87d)] **deps:** Bump the docmark group with 2 updates ([#952](https://github.com/flex-development/docast/issues/952))
- [[`69e590d`](https://github.com/flex-development/docast/commit/69e590d431771661642276eb0a7bc6dfe5f33158)] **deps:** Bump the docmark group with 3 updates ([#949](https://github.com/flex-development/docast/issues/949))
- [[`501353c`](https://github.com/flex-development/docast/commit/501353cabd6242d29a02df6b37d8705719fa31f7)] **deps:** Bump the mark group with 2 updates ([#961](https://github.com/flex-development/docast/issues/961))
- [[`cbc9d5e`](https://github.com/flex-development/docast/commit/cbc9d5e7b5016e3102ab39d7c08305a686f4403d)] **deps:** Bump validator from 13.11.0 to 13.15.20 ([#813](https://github.com/flex-development/docast/issues/813))
- [[`ec48178`](https://github.com/flex-development/docast/commit/ec48178a6be05b33decc0935560b144ec5f3cb88)] **deps:** Bump validator from 13.15.20 to 13.15.23 ([#822](https://github.com/flex-development/docast/issues/822))
- [[`3fc4c0f`](https://github.com/flex-development/docast/commit/3fc4c0fd729312059a4c1fb6ad28243cefebe7c2)] **deps:** Bump vite from 5.3.3 to 5.4.6 ([#633](https://github.com/flex-development/docast/issues/633))
- [[`b1860e0`](https://github.com/flex-development/docast/commit/b1860e01c632cdd258ab25284ee30bf06ed8101f)] **deps:** Bump vite from 6.0.11 to 6.2.4 ([#777](https://github.com/flex-development/docast/issues/777))
- [[`0ec20df`](https://github.com/flex-development/docast/commit/0ec20dfe173ee9e33fd2fd55d423b36824d2a3d9)] **deps:** bump vite from 6.0.7 to 6.0.11 ([#723](https://github.com/flex-development/docast/issues/723))
- [[`8931099`](https://github.com/flex-development/docast/commit/8931099b539188920829fe1cfaa52712308ac016)] **deps:** Bump vite from 6.2.4 to 6.3.4 ([#786](https://github.com/flex-development/docast/issues/786))
- [[`d5ec6c2`](https://github.com/flex-development/docast/commit/d5ec6c294c199089795b3290e4e15ffb7878a0da)] **deps:** Bump vite from 6.3.4 to 6.4.1 ([#810](https://github.com/flex-development/docast/issues/810))
- [[`ef9d041`](https://github.com/flex-development/docast/commit/ef9d041dca62f80d20aadd9bc39aeca72e36a5e6)] **deps:** Bump vite from 8.0.2 to 8.0.5 ([#884](https://github.com/flex-development/docast/issues/884))
- [[`54af734`](https://github.com/flex-development/docast/commit/54af734a5a0d1a3c8def5596b18f2c9e51c1fb53)] **deps:** Bump ws from 8.22.0 to 8.23.4 ([#992](https://github.com/flex-development/docast/issues/992))
- [[`89711c5`](https://github.com/flex-development/docast/commit/89711c5b92eb1674a6a5e79b8e51001beebcdfa1)] **nvm:** require `>=16.20.0`
- [[`dfe04b9`](https://github.com/flex-development/docast/commit/dfe04b9ea7862ce8b6c3cdd6f1a5f4de1b444013)] **pkg:** bundle type defintions

### :robot: Continuous Integration

- [[`8c59067`](https://github.com/flex-development/docast/commit/8c59067aab1ca679e398bcf96a18629755c242ed)] [[@dependabot](https://github.com/dependabot)] configure grouped version updates
- [[`d115aaa`](https://github.com/flex-development/docast/commit/d115aaab21ddf257e54a11ed87afae1e1a872e53)] [[@dependabot](https://github.com/dependabot)] configure private registry
- [[`be268a6`](https://github.com/flex-development/docast/commit/be268a6e64251acab24f553c5099cd0746338405)] add [@dependabot](https://github.com/dependabot) config
- [[`ddd86e2`](https://github.com/flex-development/docast/commit/ddd86e2af3828cc9d08ad359f4f2d2c44dfb63f7)] **deps:** Bump actions/add-to-project from 0.3.0 to 0.4.0 ([#10](https://github.com/flex-development/docast/issues/10))
- [[`4e4c661`](https://github.com/flex-development/docast/commit/4e4c6615f500c2ae407ab39ef5031af0251b8808)] **deps:** Bump actions/add-to-project from 0.4.0 to 0.4.1 ([#18](https://github.com/flex-development/docast/issues/18))
- [[`fc65091`](https://github.com/flex-development/docast/commit/fc65091be38086742b0b8d10ec95e34b436f86a4)] **deps:** Bump actions/add-to-project from 0.4.1 to 0.5.0 ([#99](https://github.com/flex-development/docast/issues/99))
- [[`8db2de2`](https://github.com/flex-development/docast/commit/8db2de2691e31fdc3678f9c1672b3d6355334d26)] **deps:** Bump actions/add-to-project from 0.5.0 to 0.6.0 ([#365](https://github.com/flex-development/docast/issues/365))
- [[`c6571bf`](https://github.com/flex-development/docast/commit/c6571bff023263c2af4b08ab69edfe52c7be43dd)] **deps:** Bump actions/add-to-project from 0.6.0 to 0.6.1 ([#392](https://github.com/flex-development/docast/issues/392))
- [[`414cb96`](https://github.com/flex-development/docast/commit/414cb9625d37482b928345b997300c9853ab1a57)] **deps:** Bump actions/add-to-project from 0.6.1 to 1.0.0 ([#401](https://github.com/flex-development/docast/issues/401))
- [[`2d91cf6`](https://github.com/flex-development/docast/commit/2d91cf63cb4925a2af8c5ddb2dca2bcd72065d7c)] **deps:** Bump actions/add-to-project from 1.0.0 to 1.0.1 ([#421](https://github.com/flex-development/docast/issues/421))
- [[`bb08359`](https://github.com/flex-development/docast/commit/bb08359a00d9baf8252a6e00fc976300dcf0c7f3)] **deps:** Bump actions/add-to-project from 1.0.1 to 1.0.2 ([#514](https://github.com/flex-development/docast/issues/514))
- [[`d3f598b`](https://github.com/flex-development/docast/commit/d3f598bc6dbbd90a3e0b41c04ce4b1cd12e77c98)] **deps:** Bump actions/add-to-project from 1.0.2 to 2.0.0 ([#900](https://github.com/flex-development/docast/issues/900))
- [[`c8f062a`](https://github.com/flex-development/docast/commit/c8f062a5909e92b20972bdb44a6e36d5655273bc)] **deps:** Bump actions/add-to-project from 2.0.0 to 2.0.1 ([#970](https://github.com/flex-development/docast/issues/970))
- [[`dfb44cc`](https://github.com/flex-development/docast/commit/dfb44cc3cc06ff410440f71b4efe648cca8cb114)] **deps:** Bump actions/cache from 3.2.6 to 3.3.0 ([#37](https://github.com/flex-development/docast/issues/37))
- [[`4c6fa84`](https://github.com/flex-development/docast/commit/4c6fa8411cd9ad1cf7563b5bf2a75629bff5238e)] **deps:** Bump actions/cache from 3.3.0 to 3.3.1 ([#41](https://github.com/flex-development/docast/issues/41))
- [[`dfd7f33`](https://github.com/flex-development/docast/commit/dfd7f33ff81d69cd42ad4fca24ab5077145436a5)] **deps:** Bump actions/cache from 3.3.1 to 3.3.2 ([#286](https://github.com/flex-development/docast/issues/286))
- [[`dbddbf1`](https://github.com/flex-development/docast/commit/dbddbf15de1f4f7bc3c946584af08fb87cb18eb7)] **deps:** Bump actions/cache from 3.3.2 to 4.0.0 ([#332](https://github.com/flex-development/docast/issues/332))
- [[`3042477`](https://github.com/flex-development/docast/commit/3042477d1eaa784f0bb42e75c069c7ea5cfbde56)] **deps:** Bump actions/cache from 4.0.0 to 4.0.1 ([#370](https://github.com/flex-development/docast/issues/370))
- [[`af56908`](https://github.com/flex-development/docast/commit/af5690812e0fe26ae4b1ee72eeb9b031732e1e48)] **deps:** Bump actions/cache from 4.0.1 to 4.0.2 ([#393](https://github.com/flex-development/docast/issues/393))
- [[`0d6d4e8`](https://github.com/flex-development/docast/commit/0d6d4e8ef992008f3bb7713e3b25195ffd5aa961)] **deps:** bump actions/cache from 4.0.2 to 4.1.0 ([#655](https://github.com/flex-development/docast/issues/655))
- [[`b2c9a70`](https://github.com/flex-development/docast/commit/b2c9a706cb82d3e609a4b0070c5472f31e88cfd6)] **deps:** bump actions/cache from 4.1.0 to 4.1.1 ([#662](https://github.com/flex-development/docast/issues/662))
- [[`f0d626e`](https://github.com/flex-development/docast/commit/f0d626ed1d4323ae04aa78b8e8efedf77cbe3875)] **deps:** bump actions/cache from 4.1.1 to 4.1.2 ([#678](https://github.com/flex-development/docast/issues/678))
- [[`ce77103`](https://github.com/flex-development/docast/commit/ce77103fb9bfe8ddfb970c0a4f9cb36ed0040b64)] **deps:** Bump actions/cache from 4.1.2 to 4.2.1 ([#757](https://github.com/flex-development/docast/issues/757))
- [[`f34f06c`](https://github.com/flex-development/docast/commit/f34f06cdf052e05f8d47bf5a4df6d12c70c0e257)] **deps:** Bump actions/cache from 4.2.1 to 4.2.2 ([#764](https://github.com/flex-development/docast/issues/764))
- [[`88fee67`](https://github.com/flex-development/docast/commit/88fee67f7f8ff898fc0f3ba235f140a62821ed16)] **deps:** Bump actions/cache from 4.2.2 to 4.2.3 ([#770](https://github.com/flex-development/docast/issues/770))
- [[`644a9b3`](https://github.com/flex-development/docast/commit/644a9b338d2218c8458b0f7c7f167b59146d0859)] **deps:** Bump actions/cache from 4.2.3 to 4.2.4 ([#797](https://github.com/flex-development/docast/issues/797))
- [[`cc27093`](https://github.com/flex-development/docast/commit/cc270932f2d8557c599d78feb784b9eb559d2d39)] **deps:** Bump actions/cache from 4.2.4 to 4.3.0 ([#808](https://github.com/flex-development/docast/issues/808))
- [[`62e885b`](https://github.com/flex-development/docast/commit/62e885b26fe6b114c3a9c597892362e2e998d445)] **deps:** Bump actions/cache from 4.3.0 to 5.0.0 ([#828](https://github.com/flex-development/docast/issues/828))
- [[`a16cb48`](https://github.com/flex-development/docast/commit/a16cb4842b4e3393805424f2b6b45a53cad1050c)] **deps:** Bump actions/cache from 5.0.0 to 5.0.1 ([#829](https://github.com/flex-development/docast/issues/829))
- [[`8c829a5`](https://github.com/flex-development/docast/commit/8c829a5de6285eeecd8486ad9fbb05a3c15ac23c)] **deps:** bump actions/cache from 5.0.1 to 5.0.2 ([#834](https://github.com/flex-development/docast/issues/834))
- [[`845c9aa`](https://github.com/flex-development/docast/commit/845c9aa5992461df26feb4d8c887a05dc455c32b)] **deps:** bump actions/cache from 5.0.2 to 5.0.3 ([#838](https://github.com/flex-development/docast/issues/838))
- [[`893311d`](https://github.com/flex-development/docast/commit/893311de8c38ae17acbc6b8f044344779781e008)] **deps:** Bump actions/cache from 5.0.3 to 5.0.4 ([#869](https://github.com/flex-development/docast/issues/869))
- [[`ddc2c99`](https://github.com/flex-development/docast/commit/ddc2c99587f77911b6f8647cd512d89381280de7)] **deps:** Bump actions/cache from 5.0.4 to 5.0.5 ([#890](https://github.com/flex-development/docast/issues/890))
- [[`0ddd03d`](https://github.com/flex-development/docast/commit/0ddd03d9934e95f5c561658fdd010d03e2c83be6)] **deps:** bump actions/cache from 5.0.5 to 6.1.0
- [[`5adbec7`](https://github.com/flex-development/docast/commit/5adbec715cd7c67eb99598d0b8a10933c07d9b46)] **deps:** Bump actions/checkout from 3.1.0 to 3.2.0 ([#13](https://github.com/flex-development/docast/issues/13))
- [[`eb77407`](https://github.com/flex-development/docast/commit/eb774074daaf4c8e6179353ad4eafdfcbbe6f2e7)] **deps:** Bump actions/checkout from 3.2.0 to 3.3.0 ([#15](https://github.com/flex-development/docast/issues/15))
- [[`2aefedf`](https://github.com/flex-development/docast/commit/2aefedf4cb7f7a05d021586d2fe06ac05452a86d)] **deps:** Bump actions/checkout from 3.3.0 to 3.5.0 ([#77](https://github.com/flex-development/docast/issues/77))
- [[`387f7fe`](https://github.com/flex-development/docast/commit/387f7fec9eaa49ad4aecf9ea5273472ce688ac85)] **deps:** Bump actions/checkout from 3.5.0 to 3.5.1 ([#118](https://github.com/flex-development/docast/issues/118))
- [[`dfc41ce`](https://github.com/flex-development/docast/commit/dfc41ce0610f3caeefe82c37b0275959f69cff3a)] **deps:** Bump actions/checkout from 3.5.1 to 3.5.2 ([#120](https://github.com/flex-development/docast/issues/120))
- [[`7272bc0`](https://github.com/flex-development/docast/commit/7272bc0aaebe143049c92d7efc1aeaa40a4485b5)] **deps:** Bump actions/checkout from 3.5.2 to 3.5.3 ([#198](https://github.com/flex-development/docast/issues/198))
- [[`b4cd2a2`](https://github.com/flex-development/docast/commit/b4cd2a24242083eabc702ef828769622533e8627)] **deps:** Bump actions/checkout from 3.5.3 to 3.6.0 ([#277](https://github.com/flex-development/docast/issues/277))
- [[`5a504bb`](https://github.com/flex-development/docast/commit/5a504bb819bbb25c66c98df124c976b1e1d73c9f)] **deps:** Bump actions/checkout from 3.6.0 to 4.0.0 ([#284](https://github.com/flex-development/docast/issues/284))
- [[`cf79cc2`](https://github.com/flex-development/docast/commit/cf79cc2cc31b553c8849c022ac09fc502785269e)] **deps:** Bump actions/checkout from 4.0.0 to 4.1.0 ([#302](https://github.com/flex-development/docast/issues/302))
- [[`4360347`](https://github.com/flex-development/docast/commit/436034727810f30ba699143b94cf08ca34c1d1d1)] **deps:** Bump actions/checkout from 4.1.0 to 4.1.1 ([#306](https://github.com/flex-development/docast/issues/306))
- [[`c28be3c`](https://github.com/flex-development/docast/commit/c28be3cd12eb41a9b968d450eeb45d447905d8f3)] **deps:** Bump actions/checkout from 4.1.1 to 4.1.2 ([#383](https://github.com/flex-development/docast/issues/383))
- [[`06bfb6f`](https://github.com/flex-development/docast/commit/06bfb6f9aef179209a9a717c95307869b5f3554a)] **deps:** Bump actions/checkout from 4.1.2 to 4.1.3 ([#433](https://github.com/flex-development/docast/issues/433))
- [[`61650a2`](https://github.com/flex-development/docast/commit/61650a22082aae64f171e48a6ec19c07aa42b2bd)] **deps:** Bump actions/checkout from 4.1.3 to 4.1.4 ([#441](https://github.com/flex-development/docast/issues/441))
- [[`5b0ae1f`](https://github.com/flex-development/docast/commit/5b0ae1fc8491ac3bbac7c585f4f868579db45e42)] **deps:** Bump actions/checkout from 4.1.4 to 4.1.5 ([#455](https://github.com/flex-development/docast/issues/455))
- [[`1927365`](https://github.com/flex-development/docast/commit/1927365aaeb349f3970fd10f22d6a6ce5f663083)] **deps:** Bump actions/checkout from 4.1.5 to 4.1.6 ([#464](https://github.com/flex-development/docast/issues/464))
- [[`72ad2f7`](https://github.com/flex-development/docast/commit/72ad2f7f9bcb38088eef7f86ee393413516c6cab)] **deps:** Bump actions/checkout from 4.1.6 to 4.1.7 ([#498](https://github.com/flex-development/docast/issues/498))
- [[`16ee0c2`](https://github.com/flex-development/docast/commit/16ee0c23344b33a241217a9f938ef960363cdd8c)] **deps:** Bump actions/checkout from 4.1.7 to 4.2.0 ([#644](https://github.com/flex-development/docast/issues/644))
- [[`ce40c9d`](https://github.com/flex-development/docast/commit/ce40c9d43e04cc90a4b46b20376130b4a2ca789a)] **deps:** bump actions/checkout from 4.2.0 to 4.2.1 ([#658](https://github.com/flex-development/docast/issues/658))
- [[`a4312c4`](https://github.com/flex-development/docast/commit/a4312c4e4a3215f93f30931d698d9fd7e6b3bd11)] **deps:** bump actions/checkout from 4.2.1 to 4.2.2 ([#679](https://github.com/flex-development/docast/issues/679))
- [[`812f908`](https://github.com/flex-development/docast/commit/812f908019549b0cbb8d2c2a25df06ee886b3c0c)] **deps:** Bump actions/checkout from 4.2.2 to 5.0.0 ([#800](https://github.com/flex-development/docast/issues/800))
- [[`555b18b`](https://github.com/flex-development/docast/commit/555b18b03bcedaeb5da9f610fb007c94a724a84a)] **deps:** Bump actions/checkout from 5.0.0 to 5.0.1 ([#818](https://github.com/flex-development/docast/issues/818))
- [[`146d0d7`](https://github.com/flex-development/docast/commit/146d0d710ceccebc67877c44cd8030b4a6525248)] **deps:** Bump actions/checkout from 5.0.1 to 6.0.0 ([#819](https://github.com/flex-development/docast/issues/819))
- [[`a1e1f1a`](https://github.com/flex-development/docast/commit/a1e1f1a3eb28ba88fb387bdd4ea64228112d731d)] **deps:** Bump actions/checkout from 6.0.0 to 6.0.1 ([#823](https://github.com/flex-development/docast/issues/823))
- [[`4b5569d`](https://github.com/flex-development/docast/commit/4b5569d33e6963c67f4d83b9a3f39972d71d56bb)] **deps:** bump actions/checkout from 6.0.1 to 6.0.2 ([#836](https://github.com/flex-development/docast/issues/836))
- [[`684c258`](https://github.com/flex-development/docast/commit/684c2589941a308b863c4d68cd1b7fae39641417)] **deps:** bump actions/checkout from 6.0.2 to 7.0.1
- [[`7260d4b`](https://github.com/flex-development/docast/commit/7260d4bc8632182551a4f4ead0b3338bc46b9bdd)] **deps:** Bump actions/create-github-app-token from 1.10.0 to 1.10.1 ([#483](https://github.com/flex-development/docast/issues/483))
- [[`76df6c7`](https://github.com/flex-development/docast/commit/76df6c7b97ac72f4a00aae565589194f2feebdd8)] **deps:** Bump actions/create-github-app-token from 1.10.1 to 1.10.2 ([#515](https://github.com/flex-development/docast/issues/515))
- [[`9f6c43b`](https://github.com/flex-development/docast/commit/9f6c43bc3b517c415e3feaded01259f4015e0bb5)] **deps:** Bump actions/create-github-app-token from 1.10.2 to 1.10.3 ([#521](https://github.com/flex-development/docast/issues/521))
- [[`663d9a8`](https://github.com/flex-development/docast/commit/663d9a87eed1238f3d6f233ef9b708728b2604ec)] **deps:** Bump actions/create-github-app-token from 1.10.3 to 1.10.4 ([#617](https://github.com/flex-development/docast/issues/617))
- [[`8d0cedb`](https://github.com/flex-development/docast/commit/8d0cedbf173543fa933faf86b459b30c53beb345)] **deps:** Bump actions/create-github-app-token from 1.10.4 to 1.11.0 ([#625](https://github.com/flex-development/docast/issues/625))
- [[`b956811`](https://github.com/flex-development/docast/commit/b9568116f5cc0eef59c9026169a0b6ca7c72f409)] **deps:** bump actions/create-github-app-token from 1.11.0 to 1.11.1 ([#715](https://github.com/flex-development/docast/issues/715))
- [[`0ff5841`](https://github.com/flex-development/docast/commit/0ff5841d1b618d8db98267b69e06b9599db6c261)] **deps:** Bump actions/create-github-app-token from 1.11.1 to 1.11.2 ([#738](https://github.com/flex-development/docast/issues/738))
- [[`8708167`](https://github.com/flex-development/docast/commit/8708167c218d8563ce161fdce5b33a31b019944b)] **deps:** Bump actions/create-github-app-token from 1.11.2 to 1.11.3 ([#743](https://github.com/flex-development/docast/issues/743))
- [[`3f57fc3`](https://github.com/flex-development/docast/commit/3f57fc3c76d394b461c341a2727f7ddf4ea41853)] **deps:** Bump actions/create-github-app-token from 1.11.3 to 1.11.5 ([#754](https://github.com/flex-development/docast/issues/754))
- [[`6ecd291`](https://github.com/flex-development/docast/commit/6ecd291e638d233a44350b06ee74955fe61cb7ff)] **deps:** Bump actions/create-github-app-token from 1.11.5 to 1.11.6 ([#765](https://github.com/flex-development/docast/issues/765))
- [[`3ebad81`](https://github.com/flex-development/docast/commit/3ebad813c8e280fe5b960b81ef6a71cc6e23af5c)] **deps:** Bump actions/create-github-app-token from 1.11.6 to 1.11.7 ([#771](https://github.com/flex-development/docast/issues/771))
- [[`842bd4e`](https://github.com/flex-development/docast/commit/842bd4e9c72878f83ba94099e782cd3f9b558603)] **deps:** Bump actions/create-github-app-token from 1.11.7 to 1.12.0 ([#775](https://github.com/flex-development/docast/issues/775))
- [[`d5e9b2a`](https://github.com/flex-development/docast/commit/d5e9b2adebfa4927bda1321f9ebc8536a582fe6c)] **deps:** Bump actions/create-github-app-token from 1.12.0 to 2.0.2 ([#779](https://github.com/flex-development/docast/issues/779))
- [[`94cc2d1`](https://github.com/flex-development/docast/commit/94cc2d12a0c50f4fb074d0d7f9d07497023896f8)] **deps:** Bump actions/create-github-app-token from 1.6.0 to 1.7.0 ([#331](https://github.com/flex-development/docast/issues/331))
- [[`7389f7d`](https://github.com/flex-development/docast/commit/7389f7d8018de67cadb6b2cedfb5a4149f6100ae)] **deps:** Bump actions/create-github-app-token from 1.7.0 to 1.8.0 ([#336](https://github.com/flex-development/docast/issues/336))
- [[`96d19cd`](https://github.com/flex-development/docast/commit/96d19cded38cae87401547be2aad79c197db914b)] **deps:** Bump actions/create-github-app-token from 1.8.0 to 1.8.1 ([#360](https://github.com/flex-development/docast/issues/360))
- [[`cae40e7`](https://github.com/flex-development/docast/commit/cae40e7cced5dc13ded7b693418be26a43e876f8)] **deps:** Bump actions/create-github-app-token from 1.8.1 to 1.9.0 ([#372](https://github.com/flex-development/docast/issues/372))
- [[`81df793`](https://github.com/flex-development/docast/commit/81df7931cb93f6541e1e2427f10705b5fc951fd7)] **deps:** Bump actions/create-github-app-token from 1.9.0 to 1.9.1 ([#398](https://github.com/flex-development/docast/issues/398))
- [[`de08eeb`](https://github.com/flex-development/docast/commit/de08eeb89bad38f186ead2626800e3ead1f738fe)] **deps:** Bump actions/create-github-app-token from 1.9.1 to 1.9.2 ([#404](https://github.com/flex-development/docast/issues/404))
- [[`e7baba2`](https://github.com/flex-development/docast/commit/e7baba26cfb7e51e43e6184e042e14f5291f8848)] **deps:** bump actions/create-github-app-token from 1.9.2 to 1.9.3 ([#411](https://github.com/flex-development/docast/issues/411))
- [[`4e4b529`](https://github.com/flex-development/docast/commit/4e4b5291144df3bde421973b6885d3eafc31af8d)] **deps:** Bump actions/create-github-app-token from 1.9.3 to 1.10.0 ([#446](https://github.com/flex-development/docast/issues/446))
- [[`4556945`](https://github.com/flex-development/docast/commit/455694596da4ab167bdd6b327119e6872fe59bc4)] **deps:** Bump actions/create-github-app-token from 2.0.2 to 2.0.3 ([#787](https://github.com/flex-development/docast/issues/787))
- [[`33434c4`](https://github.com/flex-development/docast/commit/33434c432f61c30c11b124ff4070b53851a5387e)] **deps:** Bump actions/create-github-app-token from 2.0.3 to 2.0.6 ([#788](https://github.com/flex-development/docast/issues/788))
- [[`cd933da`](https://github.com/flex-development/docast/commit/cd933da7352883cfddcd986ae06c7c113d9ed6b9)] **deps:** Bump actions/create-github-app-token from 2.0.6 to 2.1.1 ([#799](https://github.com/flex-development/docast/issues/799))
- [[`a920893`](https://github.com/flex-development/docast/commit/a9208931622ad1f3b09161e45dfcbc0639e029da)] **deps:** Bump actions/create-github-app-token from 2.1.1 to 2.1.4 ([#807](https://github.com/flex-development/docast/issues/807))
- [[`4a696af`](https://github.com/flex-development/docast/commit/4a696afa5482797a4056ede7a1868e9e3b79d9b0)] **deps:** Bump actions/create-github-app-token from 2.1.4 to 2.2.0 ([#820](https://github.com/flex-development/docast/issues/820))
- [[`4d8d38b`](https://github.com/flex-development/docast/commit/4d8d38b1571ad0edf21db0a7d756467342c57e33)] **deps:** Bump actions/create-github-app-token from 2.2.0 to 2.2.1 ([#825](https://github.com/flex-development/docast/issues/825))
- [[`6fdda00`](https://github.com/flex-development/docast/commit/6fdda005dc4731b798c7c080d21da0887c756fd1)] **deps:** Bump actions/create-github-app-token from 2.2.1 to 3.0.0 ([#866](https://github.com/flex-development/docast/issues/866))
- [[`3e17eb6`](https://github.com/flex-development/docast/commit/3e17eb686475075d959459aa28d632347951733f)] **deps:** Bump actions/create-github-app-token from 3.0.0 to 3.1.1 ([#889](https://github.com/flex-development/docast/issues/889))
- [[`53e6e3a`](https://github.com/flex-development/docast/commit/53e6e3a35849c41ed77162a4950634610582a2e9)] **deps:** bump actions/create-github-app-token from 3.1.1 to 3.2.0
- [[`e5a9d06`](https://github.com/flex-development/docast/commit/e5a9d0671463c84f20041062e80f81d951097517)] **deps:** Bump actions/create-github-app-token from 3.2.0 to 3.3.0 ([#938](https://github.com/flex-development/docast/issues/938))
- [[`500669b`](https://github.com/flex-development/docast/commit/500669b06bb4a8366f3d0027148c221dd8c468d0)] **deps:** Bump actions/create-github-app-token from 3.3.0 to 3.4.0 ([#976](https://github.com/flex-development/docast/issues/976))
- [[`eb061c0`](https://github.com/flex-development/docast/commit/eb061c0fbea5e4f5dc7b922db7774d144885a3ce)] **deps:** Bump actions/create-github-app-token from 3.4.0 to 3.5.0 ([#984](https://github.com/flex-development/docast/issues/984))
- [[`d0cbcfa`](https://github.com/flex-development/docast/commit/d0cbcfa57d00028c25cb43d6b68bd387ed9927ce)] **deps:** Bump actions/github-script from 6.3.3 to 6.4.0 ([#17](https://github.com/flex-development/docast/issues/17))
- [[`2895feb`](https://github.com/flex-development/docast/commit/2895feb8d75fa29f57c1644e4b6ebe30bae15c65)] **deps:** Bump actions/github-script from 6.4.0 to 6.4.1 ([#106](https://github.com/flex-development/docast/issues/106))
- [[`bcf5a6c`](https://github.com/flex-development/docast/commit/bcf5a6c564574ea9e8130c18a9c1a9f1943a502d)] **deps:** Bump actions/github-script from 7.0.1 to 8.0.0 ([#803](https://github.com/flex-development/docast/issues/803))
- [[`b900852`](https://github.com/flex-development/docast/commit/b9008524350e84c9ebea053adea394d3b20a0517)] **deps:** Bump actions/setup-node from 3.5.1 to 3.6.0 ([#14](https://github.com/flex-development/docast/issues/14))
- [[`6aae779`](https://github.com/flex-development/docast/commit/6aae7793ee0eb94715b178199722f012196dc3a9)] **deps:** Bump actions/setup-node from 3.6.0 to 3.7.0 ([#210](https://github.com/flex-development/docast/issues/210))
- [[`f8b1eb6`](https://github.com/flex-development/docast/commit/f8b1eb63da0b4c46a02f1d13dec04b7e4082b6a2)] **deps:** Bump actions/setup-node from 3.7.0 to 3.8.0 ([#266](https://github.com/flex-development/docast/issues/266))
- [[`7f49318`](https://github.com/flex-development/docast/commit/7f49318639558921f659a9c13f201d41341fa1f2)] **deps:** Bump actions/setup-node from 3.8.0 to 3.8.1 ([#273](https://github.com/flex-development/docast/issues/273))
- [[`30402f7`](https://github.com/flex-development/docast/commit/30402f7309d789078089e4e79658a06b7ef8838e)] **deps:** Bump actions/setup-node from 3.8.1 to 4.0.2 ([#329](https://github.com/flex-development/docast/issues/329))
- [[`11efceb`](https://github.com/flex-development/docast/commit/11efceb769c3e25ea36e0cf47a89c17ad7176788)] **deps:** Bump actions/setup-node from 4.0.2 to 4.0.3 ([#537](https://github.com/flex-development/docast/issues/537))
- [[`471845d`](https://github.com/flex-development/docast/commit/471845dc5ca94c7fe77fb65fe86d7618c73414be)] **deps:** Bump actions/setup-node from 4.0.3 to 4.0.4 ([#637](https://github.com/flex-development/docast/issues/637))
- [[`3bdd226`](https://github.com/flex-development/docast/commit/3bdd22680e2c8cb4c084e119f1cf4346bd02137f)] **deps:** bump actions/setup-node from 4.0.4 to 4.1.0 ([#680](https://github.com/flex-development/docast/issues/680))
- [[`b3014a1`](https://github.com/flex-development/docast/commit/b3014a1d54470e6adcb84c5516e36b0e46fac9b9)] **deps:** bump actions/setup-node from 4.1.0 to 4.2.0 ([#728](https://github.com/flex-development/docast/issues/728))
- [[`55c984f`](https://github.com/flex-development/docast/commit/55c984fdb24b15d1f399ea50ae6de51773a08a49)] **deps:** Bump actions/setup-node from 4.2.0 to 4.3.0 ([#768](https://github.com/flex-development/docast/issues/768))
- [[`47518bf`](https://github.com/flex-development/docast/commit/47518bfd6d0e243e17726f31775ce216f85fddbf)] **deps:** Bump actions/setup-node from 4.3.0 to 4.4.0 ([#783](https://github.com/flex-development/docast/issues/783))
- [[`e4e5e57`](https://github.com/flex-development/docast/commit/e4e5e57a5974a510144c1704d2adfb75a85a205e)] **deps:** Bump actions/setup-node from 4.4.0 to 5.0.0 ([#802](https://github.com/flex-development/docast/issues/802))
- [[`c5d741b`](https://github.com/flex-development/docast/commit/c5d741bd3fb740b20e12e836779c5dde698e97ef)] **deps:** Bump actions/setup-node from 5.0.0 to 6.0.0 ([#809](https://github.com/flex-development/docast/issues/809))
- [[`13f69ce`](https://github.com/flex-development/docast/commit/13f69cee0bf837d4ad6f3b8fc8895e92549923d7)] **deps:** Bump actions/setup-node from 6.0.0 to 6.1.0 ([#824](https://github.com/flex-development/docast/issues/824))
- [[`6a84380`](https://github.com/flex-development/docast/commit/6a843803e2338bb81e2e6f4e24f03395ab8bc5c1)] **deps:** Bump actions/setup-node from 6.1.0 to 6.2.0 ([#833](https://github.com/flex-development/docast/issues/833))
- [[`db114a9`](https://github.com/flex-development/docast/commit/db114a962eb24b753f37138bc6ec44e0fd27bc91)] **deps:** Bump actions/setup-node from 6.2.0 to 6.3.0 ([#858](https://github.com/flex-development/docast/issues/858))
- [[`2846854`](https://github.com/flex-development/docast/commit/28468541a79714c4bedff75b63f5c1cd70854809)] **deps:** Bump actions/setup-node from 6.3.0 to 6.4.0 ([#892](https://github.com/flex-development/docast/issues/892))
- [[`9e1856e`](https://github.com/flex-development/docast/commit/9e1856ec0b5ba0f7036e41e09721ca4bdb0da5dd)] **deps:** bump actions/setup-node from 6.4.0 to 7.0.0
- [[`4020b86`](https://github.com/flex-development/docast/commit/4020b86f92b294c72bc8cc165651ef50239960b2)] **deps:** Bump actions/setup-node from 7.0.0 to 7.1.0 ([#934](https://github.com/flex-development/docast/issues/934))
- [[`018b83f`](https://github.com/flex-development/docast/commit/018b83fed250029bb213ce7d16a967ddaec62e87)] **deps:** Bump actions/setup-node from 7.1.0 to 7.2.0 ([#980](https://github.com/flex-development/docast/issues/980))
- [[`7c24251`](https://github.com/flex-development/docast/commit/7c242518abf6150f48a802f1024ab33f2c33761a)] **deps:** Bump actions/upload-artifact from 3.1.2 to 3.1.3 ([#285](https://github.com/flex-development/docast/issues/285))
- [[`0965012`](https://github.com/flex-development/docast/commit/0965012b9ac467159c53f6d46b9d89757ea1ff16)] **deps:** Bump actions/upload-artifact from 3.1.3 to 4.3.1 ([#325](https://github.com/flex-development/docast/issues/325))
- [[`c3d225c`](https://github.com/flex-development/docast/commit/c3d225c8f00eebb23fdcdd2f82f672dd89794c9f)] **deps:** Bump actions/upload-artifact from 4.3.1 to 4.3.2 ([#429](https://github.com/flex-development/docast/issues/429))
- [[`b60a45c`](https://github.com/flex-development/docast/commit/b60a45cbc55efddae78e545dbfe13d732a4bc31b)] **deps:** Bump actions/upload-artifact from 4.3.2 to 4.3.3 ([#438](https://github.com/flex-development/docast/issues/438))
- [[`d19e8a6`](https://github.com/flex-development/docast/commit/d19e8a60293bf187b798213915ee14298da6a797)] **deps:** Bump actions/upload-artifact from 4.3.3 to 4.3.4 ([#532](https://github.com/flex-development/docast/issues/532))
- [[`6a1cc1b`](https://github.com/flex-development/docast/commit/6a1cc1b72c41cdd44a3dfde3b659a661f9fb7de8)] **deps:** Bump actions/upload-artifact from 4.3.4 to 4.3.5 ([#583](https://github.com/flex-development/docast/issues/583))
- [[`c00a5db`](https://github.com/flex-development/docast/commit/c00a5dbb5cd66f1d7b6e0a67a4822122cc8e4e7a)] **deps:** Bump actions/upload-artifact from 4.3.5 to 4.3.6 ([#587](https://github.com/flex-development/docast/issues/587))
- [[`0f216dd`](https://github.com/flex-development/docast/commit/0f216dd41fe50f8e63bd41433cdbff69ac1f4bae)] **deps:** Bump actions/upload-artifact from 4.3.6 to 4.4.0 ([#612](https://github.com/flex-development/docast/issues/612))
- [[`12a37a3`](https://github.com/flex-development/docast/commit/12a37a38c06a7af94fa363508afbb2b4a037f8c1)] **deps:** bump actions/upload-artifact from 4.4.0 to 4.4.1 ([#657](https://github.com/flex-development/docast/issues/657))
- [[`d9be65a`](https://github.com/flex-development/docast/commit/d9be65a80f2d00e7ecac7510d9e77deee7580a83)] **deps:** bump actions/upload-artifact from 4.4.1 to 4.4.2 ([#661](https://github.com/flex-development/docast/issues/661))
- [[`34a4a6e`](https://github.com/flex-development/docast/commit/34a4a6eebcef6361506dbc24110d01874fcb3a48)] **deps:** bump actions/upload-artifact from 4.4.2 to 4.4.3 ([#663](https://github.com/flex-development/docast/issues/663))
- [[`e724ecc`](https://github.com/flex-development/docast/commit/e724ecc5d43264f64871478dd843428ec9d270bf)] **deps:** bump actions/upload-artifact from 4.4.3 to 4.6.0 ([#716](https://github.com/flex-development/docast/issues/716))
- [[`d8fc779`](https://github.com/flex-development/docast/commit/d8fc7796d0b732a9e21ab1f38322379a4ff6a179)] **deps:** Bump actions/upload-artifact from 4.6.0 to 4.6.1 ([#762](https://github.com/flex-development/docast/issues/762))
- [[`a26bbf3`](https://github.com/flex-development/docast/commit/a26bbf334a40d3778dc2e4e7a6d66c8af70b5d65)] **deps:** Bump actions/upload-artifact from 4.6.1 to 4.6.2 ([#769](https://github.com/flex-development/docast/issues/769))
- [[`6a5717d`](https://github.com/flex-development/docast/commit/6a5717dbe49ea6b86c3d84d0b3c43c04d5cc3da1)] **deps:** Bump actions/upload-artifact from 4.6.2 to 5.0.0 ([#811](https://github.com/flex-development/docast/issues/811))
- [[`0616fa9`](https://github.com/flex-development/docast/commit/0616fa94baa2744e163e9f39942b329036da82fc)] **deps:** Bump actions/upload-artifact from 5.0.0 to 6.0.0 ([#830](https://github.com/flex-development/docast/issues/830))
- [[`a92dec4`](https://github.com/flex-development/docast/commit/a92dec45a260820c36815d23dffd9b6994eacb92)] **deps:** Bump actions/upload-artifact from 6.0.0 to 7.0.0 ([#854](https://github.com/flex-development/docast/issues/854))
- [[`e3d52f3`](https://github.com/flex-development/docast/commit/e3d52f38894e036ec677e2391f83805876174779)] **deps:** Bump actions/upload-artifact from 7.0.0 to 7.0.1 ([#888](https://github.com/flex-development/docast/issues/888))
- [[`37d0e66`](https://github.com/flex-development/docast/commit/37d0e6629e0be4d05971128fb60a21d84774490e)] **deps:** Bump actions/upload-artifact from 7.0.1 to 7.0.2 ([#933](https://github.com/flex-development/docast/issues/933))
- [[`b064050`](https://github.com/flex-development/docast/commit/b06405090d91969182f00aa765383c36f3bf0fa9)] **deps:** Bump andstor/file-existence-action from 2.0.0 to 3.0.0 ([#337](https://github.com/flex-development/docast/issues/337))
- [[`267909f`](https://github.com/flex-development/docast/commit/267909f7ccc219f37d351c2dffb19cf77356b36c)] **deps:** Bump codecov/codecov-action from 7.1.1 to 7.2.0 ([#987](https://github.com/flex-development/docast/issues/987))
- [[`20a40ae`](https://github.com/flex-development/docast/commit/20a40ae9edfba8386ef7a07e96f754dc0e3ca97b)] **deps:** Bump crazy-max/ghaction-import-gpg from 5.2.0 to 5.3.0 ([#150](https://github.com/flex-development/docast/issues/150))
- [[`33607cb`](https://github.com/flex-development/docast/commit/33607cb7173b6886a56e62f6e723affd080367da)] **deps:** Bump crazy-max/ghaction-import-gpg from 5.3.0 to 5.4.0 ([#283](https://github.com/flex-development/docast/issues/283))
- [[`614c5da`](https://github.com/flex-development/docast/commit/614c5daf754471b7534ffa62fa999e0318c04320)] **deps:** Bump crazy-max/ghaction-import-gpg from 5.4.0 to 6.0.0 ([#290](https://github.com/flex-development/docast/issues/290))
- [[`3236df4`](https://github.com/flex-development/docast/commit/3236df49b05260b19502b2cca7d6bce78120dcdb)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.0.0 to 6.1.0 ([#315](https://github.com/flex-development/docast/issues/315))
- [[`2e880b2`](https://github.com/flex-development/docast/commit/2e880b25070d2a8cf9b27d110472134c30efaab7)] **deps:** bump crazy-max/ghaction-import-gpg from 6.1.0 to 6.2.0 ([#682](https://github.com/flex-development/docast/issues/682))
- [[`7b72d64`](https://github.com/flex-development/docast/commit/7b72d64312681c71227f9ba9c914f1f9921ee6af)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.2.0 to 6.3.0 ([#776](https://github.com/flex-development/docast/issues/776))
- [[`53d4eef`](https://github.com/flex-development/docast/commit/53d4eef637590d8e071335263870bbf2713093d8)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.3.0 to 7.0.0 ([#857](https://github.com/flex-development/docast/issues/857))
- [[`e6286e0`](https://github.com/flex-development/docast/commit/e6286e07a17440659676bf3bf83c0fd609492d14)] **deps:** Bump crazy-max/ghaction-import-gpg from 7.0.0 to 7.1.0 ([#981](https://github.com/flex-development/docast/issues/981))
- [[`792079c`](https://github.com/flex-development/docast/commit/792079c5c1ccdf830b1a97de516f8de911723fad)] **deps:** Bump dependabot/fetch-metadata from 1.3.5 to 1.3.6 ([#16](https://github.com/flex-development/docast/issues/16))
- [[`cb43550`](https://github.com/flex-development/docast/commit/cb4355048c1a80688356bd35f2d3c2c5713f4f96)] **deps:** Bump dependabot/fetch-metadata from 1.3.6 to 1.4.0 ([#124](https://github.com/flex-development/docast/issues/124))
- [[`aeb5e40`](https://github.com/flex-development/docast/commit/aeb5e40a5368ce6cdb289209d8675f4d9cd7c333)] **deps:** Bump dependabot/fetch-metadata from 1.4.0 to 1.5.0 ([#179](https://github.com/flex-development/docast/issues/179))
- [[`bf2b3b8`](https://github.com/flex-development/docast/commit/bf2b3b8b100a693f8224d366e5c6015f540eb916)] **deps:** Bump dependabot/fetch-metadata from 1.5.0 to 1.5.1 ([#182](https://github.com/flex-development/docast/issues/182))
- [[`130280f`](https://github.com/flex-development/docast/commit/130280f9152af3c97e9c039d7230498fc6405495)] **deps:** Bump dependabot/fetch-metadata from 1.5.1 to 1.6.0 ([#204](https://github.com/flex-development/docast/issues/204))
- [[`1fc0a90`](https://github.com/flex-development/docast/commit/1fc0a90404b9f8ff21d494be4e6dac5ea721dbc2)] **deps:** Bump dessant/lock-threads from 3.0.0 to 4.0.0 ([#12](https://github.com/flex-development/docast/issues/12))
- [[`e8a17e0`](https://github.com/flex-development/docast/commit/e8a17e054aff1f3385a45d05df73a008e27082bd)] **deps:** Bump dessant/lock-threads from 4.0.0 to 4.0.1 ([#199](https://github.com/flex-development/docast/issues/199))
- [[`74cacaa`](https://github.com/flex-development/docast/commit/74cacaa44f953a0e9f4b5d59ddbc43af3ee17855)] **deps:** Bump dessant/lock-threads from 5.0.1 to 6.0.0 ([#831](https://github.com/flex-development/docast/issues/831))
- [[`50bd34d`](https://github.com/flex-development/docast/commit/50bd34d6a89150c9f33b43c6b2196542298afd85)] **deps:** Bump dprint/check from 2.3 to 2.5 ([#921](https://github.com/flex-development/docast/issues/921))
- [[`81ecd7f`](https://github.com/flex-development/docast/commit/81ecd7f1a1f22b1dff1c83bb1935b492b3234934)] **deps:** Bump dprint/check from 2.5 to 2.6 ([#971](https://github.com/flex-development/docast/issues/971))
- [[`8da2b88`](https://github.com/flex-development/docast/commit/8da2b88f06020acf835fcf74d836d2d423fa182d)] **deps:** Bump dprint/check from 2.6 to 2.7 ([#979](https://github.com/flex-development/docast/issues/979))
- [[`a805f5b`](https://github.com/flex-development/docast/commit/a805f5bf4d06a8046c75161f57cfb06f61932b75)] **deps:** Bump dprint/check from 2.7 to 2.8 ([#990](https://github.com/flex-development/docast/issues/990))
- [[`775ee49`](https://github.com/flex-development/docast/commit/775ee4906a1fb090118e2393d9a0bd82103f2d81)] **deps:** Bump flex-development/dist-tag-action from 1.1.1 to 1.1.2 ([#11](https://github.com/flex-development/docast/issues/11))
- [[`512ea7d`](https://github.com/flex-development/docast/commit/512ea7d17d3a39425522d2b0180a4db23b7b22b1)] **deps:** bump GitGuardian/ggshield-action from 1.34.0 to 1.35.0 ([#717](https://github.com/flex-development/docast/issues/717))
- [[`7d45ee4`](https://github.com/flex-development/docast/commit/7d45ee468bb3432d92524f30c499ead4a52184a3)] **deps:** Bump GitGuardian/ggshield-action from 1.35.0 to 1.36.0 ([#733](https://github.com/flex-development/docast/issues/733))
- [[`edd385b`](https://github.com/flex-development/docast/commit/edd385b523a4e4a970c21c573954e46b85b388d0)] **deps:** Bump GitGuardian/ggshield-action from 1.36.0 to 1.37.0 ([#766](https://github.com/flex-development/docast/issues/766))
- [[`ed5b066`](https://github.com/flex-development/docast/commit/ed5b0668870549fc6529c4d1ccd167b608f959dc)] **deps:** Bump GitGuardian/ggshield-action from 1.37.0 to 1.38.0 ([#774](https://github.com/flex-development/docast/issues/774))
- [[`94977d9`](https://github.com/flex-development/docast/commit/94977d9ce99a741f3d18e232d888a7d2cf808095)] **deps:** Bump GitGuardian/ggshield-action from 1.38.0 to 1.39.0 ([#785](https://github.com/flex-development/docast/issues/785))
- [[`af165d5`](https://github.com/flex-development/docast/commit/af165d5f592269045b7d231465a040cc538f4b5b)] **deps:** Bump GitGuardian/ggshield-action from 1.39.0 to 1.40.0 ([#790](https://github.com/flex-development/docast/issues/790))
- [[`388166b`](https://github.com/flex-development/docast/commit/388166bc0b625bb759f0a358d661a2470d9810e7)] **deps:** Bump GitGuardian/ggshield-action from 1.40.0 to 1.41.0 ([#792](https://github.com/flex-development/docast/issues/792))
- [[`b32cf2f`](https://github.com/flex-development/docast/commit/b32cf2f528d86b51faf565f956e518d87d6a2cb2)] **deps:** Bump GitGuardian/ggshield-action from 1.41.0 to 1.42.0 ([#796](https://github.com/flex-development/docast/issues/796))
- [[`8fa60fb`](https://github.com/flex-development/docast/commit/8fa60fb5e708a6be8fdd41b76ca2f666a1b6b5d8)] **deps:** Bump GitGuardian/ggshield-action from 1.42.0 to 1.43.0 ([#801](https://github.com/flex-development/docast/issues/801))
- [[`bb49379`](https://github.com/flex-development/docast/commit/bb49379fc13c11425c1b0ee04a9c78de91a67529)] **deps:** Bump GitGuardian/ggshield-action from 1.43.0 to 1.44.0 ([#814](https://github.com/flex-development/docast/issues/814))
- [[`ad8133f`](https://github.com/flex-development/docast/commit/ad8133f3c9d9820bba9c238e1314e72be4347e16)] **deps:** Bump GitGuardian/ggshield-action from 1.44.0 to 1.45.0 ([#817](https://github.com/flex-development/docast/issues/817))
- [[`a0a83bc`](https://github.com/flex-development/docast/commit/a0a83bc9d83a9916938a91effd512f049281d1b0)] **deps:** Bump GitGuardian/ggshield-action from 1.45.0 to 1.46.0 ([#832](https://github.com/flex-development/docast/issues/832))
- [[`4cd2988`](https://github.com/flex-development/docast/commit/4cd298853362f1171975a7abd5a59b170cb70493)] **deps:** bump GitGuardian/ggshield-action from 1.46.0 to 1.47.0 ([#837](https://github.com/flex-development/docast/issues/837))
- [[`d2dfb92`](https://github.com/flex-development/docast/commit/d2dfb9214b7776fc67c347619069289c965884c8)] **deps:** Bump hmarr/debug-action from 2.1.0 to 3.0.0 ([#333](https://github.com/flex-development/docast/issues/333))
- [[`ed722b3`](https://github.com/flex-development/docast/commit/ed722b3272562f773352984a9ff73a4304c7aaa9)] **deps:** bump jchen1/wait-for-green from 1.0.8 to 2.0.0 ([#681](https://github.com/flex-development/docast/issues/681))
- [[`b7ce43a`](https://github.com/flex-development/docast/commit/b7ce43ac1a181a2c693150df591440fdda39bc8c)] **deps:** Bump kaisugi/action-regex-match from 1.0.0 to 1.0.1 ([#330](https://github.com/flex-development/docast/issues/330))
- [[`7af8611`](https://github.com/flex-development/docast/commit/7af8611ce6fb15ba88544d48f91572ad034011fb)] **deps:** Bump kaisugi/action-regex-match from 1.0.1 to 1.0.2 ([#826](https://github.com/flex-development/docast/issues/826))
- [[`97caa16`](https://github.com/flex-development/docast/commit/97caa167bea22b4a801a494caf35e2723e13fd5c)] **deps:** Bump octokit/graphql-action from 2.2.23 to 2.2.24 ([#108](https://github.com/flex-development/docast/issues/108))
- [[`3245ee1`](https://github.com/flex-development/docast/commit/3245ee1159d342a58fec4a80371aacb75d1a9421)] **deps:** Bump octokit/graphql-action from 2.2.24 to 2.2.25 ([#215](https://github.com/flex-development/docast/issues/215))
- [[`1e5edb7`](https://github.com/flex-development/docast/commit/1e5edb7943cec44f1d68746953eee65e0df7cb03)] **deps:** Bump octokit/graphql-action from 2.2.25 to 2.3.0 ([#408](https://github.com/flex-development/docast/issues/408))
- [[`0ab0306`](https://github.com/flex-development/docast/commit/0ab0306da9ac623068fd532f4de8a0052bacb74f)] **deps:** Bump octokit/graphql-action from 2.3.0 to 2.3.1 ([#428](https://github.com/flex-development/docast/issues/428))
- [[`ca12601`](https://github.com/flex-development/docast/commit/ca12601d59773418e814efc7133eadf144916104)] **deps:** Bump octokit/graphql-action from 2.3.1 to 2.3.2 ([#467](https://github.com/flex-development/docast/issues/467))
- [[`c6513a3`](https://github.com/flex-development/docast/commit/c6513a3db91f9e7abcc9f9520aff472b28926308)] **deps:** Bump octokit/graphql-action from 2.3.2 to 3.0.0 ([#815](https://github.com/flex-development/docast/issues/815))
- [[`2371155`](https://github.com/flex-development/docast/commit/23711559be6cf8c4e8139496e2e76037bce2bb6d)] **deps:** Bump octokit/graphql-action from 3.0.0 to 3.0.2 ([#827](https://github.com/flex-development/docast/issues/827))
- [[`a6271e0`](https://github.com/flex-development/docast/commit/a6271e05bd68837088860e56e3aea1a88e160646)] **deps:** Bump streetsidesoftware/cspell-action from 8.1.2 to 8.2.0 ([#840](https://github.com/flex-development/docast/issues/840))
- [[`c025e8a`](https://github.com/flex-development/docast/commit/c025e8afa41622f75d6577c116c50498e2b5e913)] **deps:** Bump streetsidesoftware/cspell-action from 8.2.0 to 8.3.0 ([#850](https://github.com/flex-development/docast/issues/850))
- [[`54085df`](https://github.com/flex-development/docast/commit/54085df9d01351f5fcb2a955d38a2c9e141d534d)] **deps:** Bump streetsidesoftware/cspell-action from 8.3.0 to 8.4.0 ([#881](https://github.com/flex-development/docast/issues/881))
- [[`dd892ea`](https://github.com/flex-development/docast/commit/dd892eabcd4a3ca245f96d408cd361433db1fdb8)] **deps:** Bump streetsidesoftware/cspell-action from 8.4.0 to 9.1.0 ([#930](https://github.com/flex-development/docast/issues/930))
- [[`21ca6f1`](https://github.com/flex-development/docast/commit/21ca6f1af40457dca7309e26e4a6b842c5dbeffe)] **deps:** Bump streetsidesoftware/cspell-action from 9.1.0 to 9.2.0 ([#947](https://github.com/flex-development/docast/issues/947))
- [[`fb87373`](https://github.com/flex-development/docast/commit/fb873734e4a608f7af5331af896c22b750c13ab2)] **deps:** Bump streetsidesoftware/cspell-action from 9.2.0 to 9.3.0 ([#977](https://github.com/flex-development/docast/issues/977))
- [[`ea932ba`](https://github.com/flex-development/docast/commit/ea932baab93ab3cfea0e01aade358b3f6c895274)] **deps:** Bump streetsidesoftware/cspell-action from 9.3.0 to 10.0.0 ([#982](https://github.com/flex-development/docast/issues/982))
- [[`3e1eee8`](https://github.com/flex-development/docast/commit/3e1eee8a2b13df77c5e0282ddfe0fe3dbe8fceef)] **workflows:** [`add-to-project`] add items from repo admin account
- [[`2630af9`](https://github.com/flex-development/docast/commit/2630af98888a13b2af52e9ff82b2ccb7e356b1e5)] **workflows:** [`add-to-project`] run workflow when pr is synchronized
- [[`c42da43`](https://github.com/flex-development/docast/commit/c42da43322115ff49dca81d7795e813c0f74b1bb)] **workflows:** [`approve-pr`] refactor approval step conditional
- [[`7d0c985`](https://github.com/flex-development/docast/commit/7d0c985d8f895db78f4884782717356560729c94)] **workflows:** [`approve-pr`] remove `dependabot-metadata` condition
- [[`704144b`](https://github.com/flex-development/docast/commit/704144bd7d52a46450898ac91b29330b7c61f4a4)] **workflows:** [`ci`] split `ci` job into multiple jobs
- [[`d75da6b`](https://github.com/flex-development/docast/commit/d75da6b7aadee94fbf5b311dab15aed4f4cb65c5)] **workflows:** [`ci`] use `secrets.GH_REGISTRY_TOKEN`
- [[`c3961db`](https://github.com/flex-development/docast/commit/c3961dbc19367142e60435abc468325f802fe793)] **workflows:** [`dependabot-auto`] sign lockfile fix commit
- [[`723580d`](https://github.com/flex-development/docast/commit/723580dbe7f6c983f66f98b996cf917e8e637943)] **workflows:** [`integrity`] update `pull_request` event activity types
- [[`da16718`](https://github.com/flex-development/docast/commit/da1671842beaae859dda87d34e1b58afbfd2e3eb)] **workflows:** [`label-linked-issues`] set `GITHUB_TOKEN`
- [[`cfa5e8d`](https://github.com/flex-development/docast/commit/cfa5e8d411065c63d4d32541e49e045026ecdfc8)] **workflows:** [`lock-inactive-threads`] use bot token
- [[`647ffca`](https://github.com/flex-development/docast/commit/647ffca336863004e4cb71dfea91e03cd5af7b98)] **workflows:** [`no-response`] use bot token
- [[`e4f532d`](https://github.com/flex-development/docast/commit/e4f532dc42df1ff2fb0ace715f3ec4543e67ffed)] **workflows:** [`publish`] fix remove URL dependency resolution
- [[`b5fca66`](https://github.com/flex-development/docast/commit/b5fca66f93c8ce33302e795d2006be9666ddfea8)] **workflows:** [`release`] publish release from repo admin account
- [[`effd417`](https://github.com/flex-development/docast/commit/effd4177bd7a18ac32261d8977ecb1c034ea95c3)] **workflows:** [`release`] remove `close-issues` step
- [[`b17cfd3`](https://github.com/flex-development/docast/commit/b17cfd33bdecd4ec90f49f2e4ae7ce681258666c)] **workflows:** add `auto-merge`
- [[`444ce43`](https://github.com/flex-development/docast/commit/444ce43fc7692b9eac162bcd0a3561211162b0ad)] **workflows:** add `cache-cleanup`
- [[`ccd5749`](https://github.com/flex-development/docast/commit/ccd574950a22f31bb0b655c3393cec9e06aced68)] **workflows:** add `infrastructure`
- [[`c60f6b1`](https://github.com/flex-development/docast/commit/c60f6b14680a2f8bfba5ecb4b76956d7e41d63be)] **workflows:** add `typescript-canary`
- [[`3b275af`](https://github.com/flex-development/docast/commit/3b275af4dbe12bd0f5de9b938bed837b6cbecadd)] **workflows:** review
- [[`2af1e4b`](https://github.com/flex-development/docast/commit/2af1e4b28acebef7103e8c8a84284cd14cf8587a)] **workflows:** use environment files

### :pencil: Documentation

- [[`7a7c60d`](https://github.com/flex-development/docast/commit/7a7c60d60ade3d815dda51e05138b074632e35df)] [`BlockTag`] update `children` definition
- [[`937555e`](https://github.com/flex-development/docast/commit/937555ec98502479c6ea5b713454eb58c2236a98)] [`Comment`] update `children` definition
- [[`1a66c46`](https://github.com/flex-development/docast/commit/1a66c465983badba2dc3843910a327d5cf8cf6e9)] [`Parent`] update content model description
- [[`dcf75b4`](https://github.com/flex-development/docast/commit/dcf75b48c47fadddbb94fc847610ccda490bfaae)] [toc] add `TagName`
- [[`1ba9804`](https://github.com/flex-development/docast/commit/1ba9804b071f006deac22b3ca729d6483fc4c4ce)] add `docast-util-from-docs` to list of utilities
- [[`7c4355b`](https://github.com/flex-development/docast/commit/7c4355b9c5379052d84857b8d6ce1a7e4e66133e)] tag names and content
- [[`9cbbe06`](https://github.com/flex-development/docast/commit/9cbbe0616c9b2aeb3440fa1d6827f792be6c84e3)] update install instructions
- [[`68e404b`](https://github.com/flex-development/docast/commit/68e404bf698ee71b695135a2d23e10a9df83fd2f)] update overview formatting
- [[`667ffa9`](https://github.com/flex-development/docast/commit/667ffa93bbf109176c5ecab839e5da4d3630a46b)] **spec:** add specification

### :sparkles: Features

- [[`4473d5e`](https://github.com/flex-development/docast/commit/4473d5e48a0e3121197005f3f4c5eb6647ed0d10)] comment syntax nodes
- [[`bad6e24`](https://github.com/flex-development/docast/commit/bad6e2474786c3a9b74d6e6882af2689a487b544)] type metadata
- [[`4b5a07d`](https://github.com/flex-development/docast/commit/4b5a07dcef128303e3abb408cd7f21825fce1033)] **content:** [comment] add `CommentPadding`
- [[`658d918`](https://github.com/flex-development/docast/commit/658d91818f4816b15ad180cbb4a3353928e28780)] **content:** [phrasing] add `CommentLinePrefix`
- [[`f9692c5`](https://github.com/flex-development/docast/commit/f9692c5116855f97d1f23bae6543eee33d973a69)] **content:** `NodeMap`
- [[`f0feb9a`](https://github.com/flex-development/docast/commit/f0feb9ab2f157e5373c81eb819e28f885db4b8d4)] **enums:** `Kind.ACCESSOR`
- [[`ef34041`](https://github.com/flex-development/docast/commit/ef3404175f762b0f6a51b63827e929dbfff70e16)] **enums:** `Kind.STATEMENT`
- [[`56636b5`](https://github.com/flex-development/docast/commit/56636b539d95d0dbe2f439caf076dd99d63c707c)] **enums:** `Kind`, `Modifier`
- [[`7b2fac1`](https://github.com/flex-development/docast/commit/7b2fac1ec94cecc90784914f7d58bdcbdf20ad70)] **interfaces:** `Point`
- [[`0b76065`](https://github.com/flex-development/docast/commit/0b76065b4b29077aaea9ae2749ddb021e2fb10a4)] **nodes:** `BlockTag#text`
- [[`0558cd7`](https://github.com/flex-development/docast/commit/0558cd7df5bb52b56ec0f2c35886f65807346837)] **nodes:** `InlineTag#text`
- [[`19b7614`](https://github.com/flex-development/docast/commit/19b761489a5afa3ffc1aec037c8b6e6a467b96da)] **symbol:** `nt`
- [[`b801fe8`](https://github.com/flex-development/docast/commit/b801fe8462e39c460c0de44fdef263b03ea7d0b4)] **ts:** implement specification in typescript
- [[`f28274d`](https://github.com/flex-development/docast/commit/f28274ddfc0f07894959b6dfb9b737f4dec5d5f4)] **types:** `Child`
- [[`0e244ce`](https://github.com/flex-development/docast/commit/0e244ce6b8d02f160430403cd8b9fb86deaf7ea9)] **types:** `DocastNode`
- [[`fa6d75b`](https://github.com/flex-development/docast/commit/fa6d75bb2879d2c84d59df694b24cb1885ae98db)] **types:** `ParentType`
- [[`102d953`](https://github.com/flex-development/docast/commit/102d9533ebd3c959a6eba2dfe716dc06247ff790)] **types:** add `compiler-types` package
- [[`0948945`](https://github.com/flex-development/docast/commit/0948945879b0c39d529c4e45ed272ed23b162d87)] **types:** `AnyNode`, `AnyParent`, `Child`
- [[`a86be18`](https://github.com/flex-development/docast/commit/a86be18fbbe2b0d81e95dbd73fb023a871234fd0)] **types:** `TagName`
- [[`9d3e3c3`](https://github.com/flex-development/docast/commit/9d3e3c3e7b6882dd789f87dfe492b5fabcca1684)] **util-builder:** add package

### :bug: Fixes

- [[`14c75c2`](https://github.com/flex-development/docast/commit/14c75c2f3c3814e78b70a09c84333ae22807462b)] **enums:** typo in `Modifier.DECLARE` value
- [[`b18b198`](https://github.com/flex-development/docast/commit/b18b198b49578c3649bcb285d4fd2312a7b2fff6)] **install:** [git] make `postinstall` script work with git install
- [[`e0403e8`](https://github.com/flex-development/docast/commit/e0403e855267a7a23b7276c6b1a69674856d8573)] **interfaces:** [`Context`] `kind`
- [[`6a9fcae`](https://github.com/flex-development/docast/commit/6a9fcae5fb68affa120d7fd51fdd47b212ee5d22)] **interfaces:** [`Point`] ensure `offset` is a `number`

### :house_with_garden: Housekeeping

- [[`b707dff`](https://github.com/flex-development/docast/commit/b707dff135247944e9905de84b1b5c4a0197f7ab)] `.mts` migration
- [[`d3525a6`](https://github.com/flex-development/docast/commit/d3525a6230df113071101ee8bb1430791a681a94)] `dprint config update`
- [[`7850ef7`](https://github.com/flex-development/docast/commit/7850ef7f66f4c995ee7f0ecfee84fdb05506fb44)] analyze types distribution
- [[`bd1058c`](https://github.com/flex-development/docast/commit/bd1058ca64cf71ee2c973b91dbd3c277c0e784b7)] eslint v9 migration
- [[`c2b0bcc`](https://github.com/flex-development/docast/commit/c2b0bcca195a6ba4e425695ed2e1a3fbdb3dff85)] monorepo conversion
- [[`4cdfca8`](https://github.com/flex-development/docast/commit/4cdfca8baba0a02ee76a122b0243de3e671c82b7)] sync config files
- [[`bec49b3`](https://github.com/flex-development/docast/commit/bec49b3caf5608d70f66aa692deaa74832817885)] update config files
- [[`8825b97`](https://github.com/flex-development/docast/commit/8825b9787064722fced95a2abd7c78a34a29b7d6)] update dev and test environments
- [[`d5b2657`](https://github.com/flex-development/docast/commit/d5b2657b33eaf14934a64fc176872b45fbbc8914)] update project architecture
- [[`0ba6dc6`](https://github.com/flex-development/docast/commit/0ba6dc6eb09983b835dbb968176f21360349c7a5)] update project architecture
- [[`a4e63c0`](https://github.com/flex-development/docast/commit/a4e63c0affe338eb1a68208f936036ce836aa2c9)] **github:** add "package manager" dropdown to bug report template
- [[`9c010fe`](https://github.com/flex-development/docast/commit/9c010fe1d299eb509b68d36a0559d441d1b9a3cc)] **github:** add "typescript version" input to bug report template
- [[`f475f25`](https://github.com/flex-development/docast/commit/f475f251310ab3e7d7bb5d01bc3e4c96225c47a2)] **github:** add commit scope `chore`
- [[`3c86791`](https://github.com/flex-development/docast/commit/3c86791192ec79c61a8d977bd33dd0be366a3e44)] **github:** configure sponsor button
- [[`0dd9d60`](https://github.com/flex-development/docast/commit/0dd9d604d4f3f2017181d99304cfe3d42bf31c6f)] **github:** remove "tests" section from pull request template
- [[`65f2bf5`](https://github.com/flex-development/docast/commit/65f2bf5d77b70b6521ca8a58afd618626c1ad89a)] **tests:** fix frozen ci tests
- [[`02c7b7d`](https://github.com/flex-development/docast/commit/02c7b7d20c91350840acc6e395e73b60e4a42589)] **tests:** fix test runner

### :mechanical_arm: Refactors

- [[`7bbd227`](https://github.com/flex-development/docast/commit/7bbd227eb9e90e2e3630166733688afd7cbbec67)] remove `members` from comment context
- [[`5bbe9f3`](https://github.com/flex-development/docast/commit/5bbe9f3f266379047cda06cf9c1e37aef693a7f0)] remove `modifiers` from comment context
- [[`4011996`](https://github.com/flex-development/docast/commit/40119966a1dda7bc34f2ce6b1ba26380b61cf751)] api
- [[`d2a9d2a`](https://github.com/flex-development/docast/commit/d2a9d2a584473375d143e29f51ce57d5c6293efa)] **content:** [`Description`] re-add `mdast.Paragraph`
- [[`4fdb553`](https://github.com/flex-development/docast/commit/4fdb553bfd74db7d3e698fbc25732086bb0900bd)] **content:** maps
- [[`90e3bf8`](https://github.com/flex-development/docast/commit/90e3bf814ce19a3ae76a7036e04df7d0dd26b44b)] **docast:** define independent node contracts
- [[`7dd5fbc`](https://github.com/flex-development/docast/commit/7dd5fbca2dcc678284b02e53f4f7e37aa3d05e3e)] **ecosystem:** `mark` ecosystem update
- [[`5d0d32a`](https://github.com/flex-development/docast/commit/5d0d32a24c43228aab0c52030c1d85f4fbd01c48)] **enums:** `Kind.CONST_ENUM` -> `Kind.ENUM_CONST`
- [[`f992cd1`](https://github.com/flex-development/docast/commit/f992cd14bf52630a34f52d3e4e3ae18fb7f2d725)] **enums:** `Kind.ENUM_MEMBER` -> `Kind.MEMBER`
- [[`179070b`](https://github.com/flex-development/docast/commit/179070b209b9e4112358407767ca99f14b466579)] **enums:** `Kind.METHOD_DECLARATION`, `Kind.METHOD_SIGNATURE` -> `Kind.METHOD`
- [[`49ddaa3`](https://github.com/flex-development/docast/commit/49ddaa3975618dbda6eec5fd2efbed6219afedad)] **enums:** `Kind.MODULE_DECLARATION` -> `Kind.MODULE`
- [[`bca6e37`](https://github.com/flex-development/docast/commit/bca6e3734a39311485dde66ae44ae0ed3533102c)] **enums:** `Kind.PROPERTY_DECLARATION`, `Kind.PROPERTY_SIGNATURE` -> `Kind.PROPERTY`
- [[`2641b5f`](https://github.com/flex-development/docast/commit/2641b5fa98dec1c84c08ed599db9ab10df8187b3)] **interfaces:** `CodeSegment`
- [[`47342d2`](https://github.com/flex-development/docast/commit/47342d22bc37918fa2220da94469e630df45464c)] **mixins:** remove `Tag#prefix`
- [[`cd14f96`](https://github.com/flex-development/docast/commit/cd14f9633ed0f0770901c4f87c5cf8bf41250fe4)] **nodes:** [`BlockTag`] define `children` as discriminate union
- [[`b8e7388`](https://github.com/flex-development/docast/commit/b8e7388bfcc1de8c51924a36815e30b3df4654a0)] **nodes:** [`Root`] allow `position`
- [[`c178afd`](https://github.com/flex-development/docast/commit/c178afd863df92715c0560970e2062b1eded2e70)] **nodes:** `Comment#children`
- [[`043d475`](https://github.com/flex-development/docast/commit/043d475a13bb617106c3ed7d80d69d515d690245)] **nodes:** camelcase node types
- [[`4bb7100`](https://github.com/flex-development/docast/commit/4bb71009f1d426da128c1496242c514e99132e3b)] **spec:** rewrite specification

### :white_check_mark: Testing

- [[`eaf2254`](https://github.com/flex-development/docast/commit/eaf2254b9add2474311edb3e60e7fbe2342892f1)] **ts:** add remaining type tests

## [1.0.0-beta.6](https://github.com/flex-development/docast/compare/1.0.0-beta.5...1.0.0-beta.6) (2026-10-17)

### :sparkles: Features

- [[`658d918`](https://github.com/flex-development/docast/commit/658d91818f4816b15ad180cbb4a3353928e28780)] **content:** [phrasing] add `CommentLinePrefix`

## [1.0.0-beta.5](https://github.com/flex-development/docast/compare/1.0.0-beta.4...1.0.0-beta.5) (2026-10-16)

### :package: Build

- [[`c4ff502`](https://github.com/flex-development/docast/commit/c4ff502752888321d4771cdfe47a1243ef6daefe)] **deps-dev:** Bump the vitest group with 3 updates ([#942](https://github.com/flex-development/docast/issues/942))

### :sparkles: Features

- [[`4b5a07d`](https://github.com/flex-development/docast/commit/4b5a07dcef128303e3abb408cd7f21825fce1033)] **content:** [comment] add `CommentPadding`

## [1.0.0-beta.4](https://github.com/flex-development/docast/compare/1.0.0-beta.3...1.0.0-beta.4) (2026-10-15)

### ⚠ BREAKING CHANGES

- comment syntax nodes

### :package: Build

- [[`ee0425a`](https://github.com/flex-development/docast/commit/ee0425aab041ebe043a00b7b0fd0594e7d3b22ec)] **deps-dev:** Bump dprint from 0.61.1 to 0.62.0 ([#936](https://github.com/flex-development/docast/issues/936))
- [[`ee65e4c`](https://github.com/flex-development/docast/commit/ee65e4c7e4e73b70174752f11b678d2f34a940cd)] **deps-dev:** bump dprint from 0.62.0 to 0.63.0
- [[`58d2577`](https://github.com/flex-development/docast/commit/58d257702cbc8b1577d12bf0bb28e64722452aa7)] **deps-dev:** Bump node-notifier from 10.0.1 to 11.0.0 ([#935](https://github.com/flex-development/docast/issues/935))
- [[`c743448`](https://github.com/flex-development/docast/commit/c7434489dfbac3b0e2940af330d5766a202e8e74)] **deps-dev:** Bump rollup from 4.64.3 to 4.64.5 ([#937](https://github.com/flex-development/docast/issues/937))

### :robot: Continuous Integration

- [[`e5a9d06`](https://github.com/flex-development/docast/commit/e5a9d0671463c84f20041062e80f81d951097517)] **deps:** Bump actions/create-github-app-token from 3.2.0 to 3.3.0 ([#938](https://github.com/flex-development/docast/issues/938))
- [[`4020b86`](https://github.com/flex-development/docast/commit/4020b86f92b294c72bc8cc165651ef50239960b2)] **deps:** Bump actions/setup-node from 7.0.0 to 7.1.0 ([#934](https://github.com/flex-development/docast/issues/934))
- [[`37d0e66`](https://github.com/flex-development/docast/commit/37d0e6629e0be4d05971128fb60a21d84774490e)] **deps:** Bump actions/upload-artifact from 7.0.1 to 7.0.2 ([#933](https://github.com/flex-development/docast/issues/933))
- [[`dd892ea`](https://github.com/flex-development/docast/commit/dd892eabcd4a3ca245f96d408cd361433db1fdb8)] **deps:** Bump streetsidesoftware/cspell-action from 8.4.0 to 9.1.0 ([#930](https://github.com/flex-development/docast/issues/930))

### :sparkles: Features

- [[`4473d5e`](https://github.com/flex-development/docast/commit/4473d5e48a0e3121197005f3f4c5eb6647ed0d10)] comment syntax nodes

## [1.0.0-beta.3](https://github.com/flex-development/docast/compare/1.0.0-beta.2...1.0.0-beta.3) (2026-10-08)

### ⚠ BREAKING CHANGES

- api

### :package: Build

- [[`0d74c50`](https://github.com/flex-development/docast/commit/0d74c501784d1b82490c63f8a2c879bce2330a3c)] **deps-dev:** Bump @commitlint/cli from 20.4.1 to 20.4.2 in the commitlint group ([#847](https://github.com/flex-development/docast/issues/847))
- [[`e508b77`](https://github.com/flex-development/docast/commit/e508b77484bd5eecf928133a8f7f66915f028089)] **deps-dev:** Bump @commitlint/cli from 20.5.0 to 20.5.2 in the commitlint group ([#896](https://github.com/flex-development/docast/issues/896))
- [[`3855df4`](https://github.com/flex-development/docast/commit/3855df4ad09d0bc1e39e9ec5fef91c5a952af0b8)] **deps-dev:** Bump @commitlint/cli from 20.5.2 to 20.5.3 in the commitlint group ([#898](https://github.com/flex-development/docast/issues/898))
- [[`df1a6fe`](https://github.com/flex-development/docast/commit/df1a6fe848cc2445d8893345eb3465a6e00dd9fa)] **deps-dev:** Bump @commitlint/types from 20.5.0 to 21.2.3 in the commitlint group across 1 directory ([#922](https://github.com/flex-development/docast/issues/922))
- [[`7cd4017`](https://github.com/flex-development/docast/commit/7cd401776fdc857c15d28706377a70ffa960d1be)] **deps-dev:** Bump cspell from 9.6.4 to 9.7.0 ([#851](https://github.com/flex-development/docast/issues/851))
- [[`cf39fde`](https://github.com/flex-development/docast/commit/cf39fde5bf3ddc027867a8e6a7228cfe3aeb4131)] **deps-dev:** Bump cspell from 9.7.0 to 10.0.0 ([#882](https://github.com/flex-development/docast/issues/882))
- [[`77529d3`](https://github.com/flex-development/docast/commit/77529d369acc6c77281c7dfec208bb952f4ff199)] **deps-dev:** Bump dprint from 0.51.1 to 0.52.0 ([#853](https://github.com/flex-development/docast/issues/853))
- [[`2f32dda`](https://github.com/flex-development/docast/commit/2f32dda336dac6587fd1ace56ab8dfbce0289a93)] **deps-dev:** Bump dprint from 0.52.0 to 0.53.0 ([#868](https://github.com/flex-development/docast/issues/868))
- [[`8c7955c`](https://github.com/flex-development/docast/commit/8c7955c8474003e2f61cddac06ddcd04b39a6732)] **deps-dev:** Bump dprint from 0.53.0 to 0.53.1 ([#877](https://github.com/flex-development/docast/issues/877))
- [[`b880429`](https://github.com/flex-development/docast/commit/b8804292034c7c60848f3508e2c123ac1ac75d7b)] **deps-dev:** Bump dprint from 0.53.1 to 0.53.2 ([#879](https://github.com/flex-development/docast/issues/879))
- [[`d2ab0c9`](https://github.com/flex-development/docast/commit/d2ab0c94066bd38a265813ecfb1a02839a2a3087)] **deps-dev:** Bump dprint from 0.53.2 to 0.54.0 ([#887](https://github.com/flex-development/docast/issues/887))
- [[`60dbd4a`](https://github.com/flex-development/docast/commit/60dbd4a925388e02dc80a41deed66ba2d35f9353)] **deps-dev:** Bump editorconfig from 3.0.1 to 3.0.2 ([#855](https://github.com/flex-development/docast/issues/855))
- [[`554dd78`](https://github.com/flex-development/docast/commit/554dd78d90c80af68c89758e8b8766cf39c9e7af)] **deps-dev:** Bump rollup from 4.57.1 to 4.59.0 ([#848](https://github.com/flex-development/docast/issues/848))
- [[`67bf9b9`](https://github.com/flex-development/docast/commit/67bf9b95fdbd87007be44ecf9fef03f782e90e5d)] **deps-dev:** Bump rollup from 4.59.0 to 4.60.0 ([#870](https://github.com/flex-development/docast/issues/870))
- [[`814345b`](https://github.com/flex-development/docast/commit/814345b334e590cc26c07d8213a4020da356b00a)] **deps-dev:** Bump rollup from 4.60.0 to 4.60.1 ([#878](https://github.com/flex-development/docast/issues/878))
- [[`e26dda9`](https://github.com/flex-development/docast/commit/e26dda9711f8ed277fefb1a91469d51bf728943f)] **deps-dev:** Bump rollup from 4.60.1 to 4.60.2 ([#893](https://github.com/flex-development/docast/issues/893))
- [[`cc5d73a`](https://github.com/flex-development/docast/commit/cc5d73a69d74d6c76957e0cc8cf2e25c4ac1941d)] **deps-dev:** Bump rollup-plugin-dts from 6.3.0 to 6.4.0 ([#865](https://github.com/flex-development/docast/issues/865))
- [[`937a0c9`](https://github.com/flex-development/docast/commit/937a0c9d8a09d8d15df1f2673add3d2a5ec73e97)] **deps-dev:** Bump rollup-plugin-dts from 6.4.0 to 6.4.1 ([#871](https://github.com/flex-development/docast/issues/871))
- [[`f06bb69`](https://github.com/flex-development/docast/commit/f06bb696760bcdafe436fba9553d2bf4bbd17bcf)] **deps-dev:** Bump the commitlint group with 2 updates ([#859](https://github.com/flex-development/docast/issues/859))
- [[`ead53b9`](https://github.com/flex-development/docast/commit/ead53b9b3cb2313801c3f6cc36c027c5d4bc318b)] **deps-dev:** Bump the commitlint group with 2 updates ([#863](https://github.com/flex-development/docast/issues/863))
- [[`bb2b0e2`](https://github.com/flex-development/docast/commit/bb2b0e2f25090f24e0d941c7cd2901deca7191c7)] **deps-dev:** Bump the commitlint group with 2 updates ([#867](https://github.com/flex-development/docast/issues/867))
- [[`0cac5bb`](https://github.com/flex-development/docast/commit/0cac5bbddd238fbdc1063a1f6a5a33952d6d8c3d)] **deps-dev:** Bump the vitest group with 3 updates ([#864](https://github.com/flex-development/docast/issues/864))
- [[`732dc18`](https://github.com/flex-development/docast/commit/732dc18b86d4fa81f1c30717172cd6a4aa78e63a)] **deps-dev:** Bump the vitest group with 3 updates ([#873](https://github.com/flex-development/docast/issues/873))
- [[`7290d8a`](https://github.com/flex-development/docast/commit/7290d8a956b7bd160b06e59914b0af52edb53ceb)] **deps-dev:** Bump the vitest group with 3 updates ([#876](https://github.com/flex-development/docast/issues/876))
- [[`feab41f`](https://github.com/flex-development/docast/commit/feab41fb06724e32560ad9c3bf815cfe1bd87c51)] **deps-dev:** Bump the vitest group with 3 updates ([#885](https://github.com/flex-development/docast/issues/885))
- [[`6cd6f1e`](https://github.com/flex-development/docast/commit/6cd6f1e8a234ccbaa76914e2d29b2170b133ddcf)] **deps-dev:** Bump the vitest group with 3 updates ([#886](https://github.com/flex-development/docast/issues/886))
- [[`44e94b5`](https://github.com/flex-development/docast/commit/44e94b539edac3b90dc5094c232d2c8b6c46f72a)] **deps-dev:** Bump the vitest group with 3 updates ([#895](https://github.com/flex-development/docast/issues/895))
- [[`d6e57c0`](https://github.com/flex-development/docast/commit/d6e57c09841c56fdd1eee1ba475d52da135d0320)] **deps-dev:** Bump typescript from 5.9.3 to 6.0.2 ([#874](https://github.com/flex-development/docast/issues/874))
- [[`27d9582`](https://github.com/flex-development/docast/commit/27d95825cb9177792ebc521b8f21d88bfe01f402)] **deps-dev:** Bump typescript from 6.0.2 to 6.0.3 ([#891](https://github.com/flex-development/docast/issues/891))
- [[`40ccc67`](https://github.com/flex-development/docast/commit/40ccc67b4e3551229564dbb3285287f15a833214)] **deps:** Bump @humanfs/node from 0.16.7 to 0.16.8 ([#927](https://github.com/flex-development/docast/issues/927))
- [[`195037f`](https://github.com/flex-development/docast/commit/195037ff73c4126ef73ce611d870dcb9b5f12780)] **deps:** Bump baseline-browser-mapping from 2.9.19 to 2.11.27 ([#923](https://github.com/flex-development/docast/issues/923))
- [[`61f32e2`](https://github.com/flex-development/docast/commit/61f32e2ff22414955b48556ce997b39b2e4edb62)] **deps:** Bump browserslist from 4.28.1 to 4.29.3 ([#926](https://github.com/flex-development/docast/issues/926))
- [[`1ad70d1`](https://github.com/flex-development/docast/commit/1ad70d122642fffb8500035809716ee488d0ffb2)] **deps:** Bump fast-uri from 3.1.0 to 3.1.8 ([#925](https://github.com/flex-development/docast/issues/925))
- [[`ca021a8`](https://github.com/flex-development/docast/commit/ca021a8d033b6aa0a8dbacf7e9aed2041113b7dc)] **deps:** Bump ip-address from 10.1.0 to 10.7.3 ([#924](https://github.com/flex-development/docast/issues/924))
- [[`837a829`](https://github.com/flex-development/docast/commit/837a8294d15a88c731051bb4e25a9c791c1fd550)] **deps:** Bump lodash from 4.17.23 to 4.18.1 ([#880](https://github.com/flex-development/docast/issues/880))
- [[`21a31b3`](https://github.com/flex-development/docast/commit/21a31b372a75903ed6042d588b8102f3f5b5e4be)] **deps:** Bump minimatch from 3.1.2 to 3.1.5 ([#856](https://github.com/flex-development/docast/issues/856))
- [[`251b926`](https://github.com/flex-development/docast/commit/251b926147d4de47c63387ae324c7f75cf8e8f00)] **deps:** Bump picomatch from 2.3.1 to 2.3.2 ([#875](https://github.com/flex-development/docast/issues/875))
- [[`c34a295`](https://github.com/flex-development/docast/commit/c34a2959a0c1ad1b982a3385f2e47ec6fac7f502)] **deps:** Bump postcss from 8.5.8 to 8.5.12 ([#897](https://github.com/flex-development/docast/issues/897))
- [[`d447f09`](https://github.com/flex-development/docast/commit/d447f094e65a263d78c79d98307d727444c5a897)] **deps:** Bump tar from 7.5.11 to 7.5.22 ([#917](https://github.com/flex-development/docast/issues/917))
- [[`ca7d4cb`](https://github.com/flex-development/docast/commit/ca7d4cb35eefe22c2121fd8568cedd4994d178bb)] **deps:** Bump tar from 7.5.7 to 7.5.9 ([#846](https://github.com/flex-development/docast/issues/846))
- [[`55dc3c5`](https://github.com/flex-development/docast/commit/55dc3c5b6a576f27089e3718d8b632638752cd71)] **deps:** Bump tar from 7.5.9 to 7.5.11 ([#862](https://github.com/flex-development/docast/issues/862))
- [[`ef9d041`](https://github.com/flex-development/docast/commit/ef9d041dca62f80d20aadd9bc39aeca72e36a5e6)] **deps:** Bump vite from 8.0.2 to 8.0.5 ([#884](https://github.com/flex-development/docast/issues/884))

### :robot: Continuous Integration

- [[`d3f598b`](https://github.com/flex-development/docast/commit/d3f598bc6dbbd90a3e0b41c04ce4b1cd12e77c98)] **deps:** Bump actions/add-to-project from 1.0.2 to 2.0.0 ([#900](https://github.com/flex-development/docast/issues/900))
- [[`893311d`](https://github.com/flex-development/docast/commit/893311de8c38ae17acbc6b8f044344779781e008)] **deps:** Bump actions/cache from 5.0.3 to 5.0.4 ([#869](https://github.com/flex-development/docast/issues/869))
- [[`ddc2c99`](https://github.com/flex-development/docast/commit/ddc2c99587f77911b6f8647cd512d89381280de7)] **deps:** Bump actions/cache from 5.0.4 to 5.0.5 ([#890](https://github.com/flex-development/docast/issues/890))
- [[`0ddd03d`](https://github.com/flex-development/docast/commit/0ddd03d9934e95f5c561658fdd010d03e2c83be6)] **deps:** bump actions/cache from 5.0.5 to 6.1.0
- [[`684c258`](https://github.com/flex-development/docast/commit/684c2589941a308b863c4d68cd1b7fae39641417)] **deps:** bump actions/checkout from 6.0.2 to 7.0.1
- [[`6fdda00`](https://github.com/flex-development/docast/commit/6fdda005dc4731b798c7c080d21da0887c756fd1)] **deps:** Bump actions/create-github-app-token from 2.2.1 to 3.0.0 ([#866](https://github.com/flex-development/docast/issues/866))
- [[`3e17eb6`](https://github.com/flex-development/docast/commit/3e17eb686475075d959459aa28d632347951733f)] **deps:** Bump actions/create-github-app-token from 3.0.0 to 3.1.1 ([#889](https://github.com/flex-development/docast/issues/889))
- [[`53e6e3a`](https://github.com/flex-development/docast/commit/53e6e3a35849c41ed77162a4950634610582a2e9)] **deps:** bump actions/create-github-app-token from 3.1.1 to 3.2.0
- [[`db114a9`](https://github.com/flex-development/docast/commit/db114a962eb24b753f37138bc6ec44e0fd27bc91)] **deps:** Bump actions/setup-node from 6.2.0 to 6.3.0 ([#858](https://github.com/flex-development/docast/issues/858))
- [[`2846854`](https://github.com/flex-development/docast/commit/28468541a79714c4bedff75b63f5c1cd70854809)] **deps:** Bump actions/setup-node from 6.3.0 to 6.4.0 ([#892](https://github.com/flex-development/docast/issues/892))
- [[`9e1856e`](https://github.com/flex-development/docast/commit/9e1856ec0b5ba0f7036e41e09721ca4bdb0da5dd)] **deps:** bump actions/setup-node from 6.4.0 to 7.0.0
- [[`a92dec4`](https://github.com/flex-development/docast/commit/a92dec45a260820c36815d23dffd9b6994eacb92)] **deps:** Bump actions/upload-artifact from 6.0.0 to 7.0.0 ([#854](https://github.com/flex-development/docast/issues/854))
- [[`e3d52f3`](https://github.com/flex-development/docast/commit/e3d52f38894e036ec677e2391f83805876174779)] **deps:** Bump actions/upload-artifact from 7.0.0 to 7.0.1 ([#888](https://github.com/flex-development/docast/issues/888))
- [[`53d4eef`](https://github.com/flex-development/docast/commit/53d4eef637590d8e071335263870bbf2713093d8)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.3.0 to 7.0.0 ([#857](https://github.com/flex-development/docast/issues/857))
- [[`50bd34d`](https://github.com/flex-development/docast/commit/50bd34d6a89150c9f33b43c6b2196542298afd85)] **deps:** Bump dprint/check from 2.3 to 2.5 ([#921](https://github.com/flex-development/docast/issues/921))
- [[`c025e8a`](https://github.com/flex-development/docast/commit/c025e8afa41622f75d6577c116c50498e2b5e913)] **deps:** Bump streetsidesoftware/cspell-action from 8.2.0 to 8.3.0 ([#850](https://github.com/flex-development/docast/issues/850))
- [[`54085df`](https://github.com/flex-development/docast/commit/54085df9d01351f5fcb2a955d38a2c9e141d534d)] **deps:** Bump streetsidesoftware/cspell-action from 8.3.0 to 8.4.0 ([#881](https://github.com/flex-development/docast/issues/881))

### :house_with_garden: Housekeeping

- [[`d5b2657`](https://github.com/flex-development/docast/commit/d5b2657b33eaf14934a64fc176872b45fbbc8914)] update project architecture

### :mechanical_arm: Refactors

- [[`4011996`](https://github.com/flex-development/docast/commit/40119966a1dda7bc34f2ce6b1ba26380b61cf751)] api

## [1.0.0-beta.2](https://github.com/flex-development/docast/compare/1.0.0-beta.1...1.0.0-beta.2) (2026-02-13)

### :package: Build

- [[`e00fe4a`](https://github.com/flex-development/docast/commit/e00fe4a9d3b288794e1cbba372fa0d0f8e650e34)] **deps:** bump @types/unist from 3.0.2 to 3.0.3

## [1.0.0-beta.1](https://github.com/flex-development/docast/compare/1.0.0-alpha.18...1.0.0-beta.1) (2026-02-13)

### :package: Build

- [[`2307204`](https://github.com/flex-development/docast/commit/23072041e777b6f761ba5969cc372152e2668768)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.3 to 0.15.4 ([#591](https://github.com/flex-development/docast/issues/591))
- [[`3d65dc0`](https://github.com/flex-development/docast/commit/3d65dc08ac2b2188cabc986b8d9cf3bf539137c0)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.4 to 0.16.1 ([#620](https://github.com/flex-development/docast/issues/620))
- [[`8a519d5`](https://github.com/flex-development/docast/commit/8a519d5b26644f97cd77645a74d5ed23b1b4bc86)] **deps-dev:** Bump @arethetypeswrong/cli from 0.16.1 to 0.16.2 ([#623](https://github.com/flex-development/docast/issues/623))
- [[`6165818`](https://github.com/flex-development/docast/commit/616581881a05a423f8552974ea29a81858cc459b)] **deps-dev:** Bump @arethetypeswrong/cli from 0.16.2 to 0.16.4 ([#632](https://github.com/flex-development/docast/issues/632))
- [[`1adb0da`](https://github.com/flex-development/docast/commit/1adb0da770a7ec802f5d95a063766a31b9ccdc5b)] **deps-dev:** Bump @commitlint/cli from 19.3.0 to 19.4.0 in the commitlint group ([#588](https://github.com/flex-development/docast/issues/588))
- [[`90b4aeb`](https://github.com/flex-development/docast/commit/90b4aebe9e0053a80d69e4c2c97b53d647a03c16)] **deps-dev:** Bump @commitlint/cli from 19.4.0 to 19.4.1 in the commitlint group ([#610](https://github.com/flex-development/docast/issues/610))
- [[`0ed464a`](https://github.com/flex-development/docast/commit/0ed464a8f8e1a11f2a9bcf2209a2992caf93417e)] **deps-dev:** Bump @commitlint/cli from 19.6.1 to 19.7.1 in the commitlint group ([#739](https://github.com/flex-development/docast/issues/739))
- [[`edd33c2`](https://github.com/flex-development/docast/commit/edd33c2f5035d8d66cf2d83555161edce7d07a9f)] **deps-dev:** bump @flex-development/pathe from 2.0.0 to 3.0.0 in the flex-development group ([#647](https://github.com/flex-development/docast/issues/647))
- [[`befe7cf`](https://github.com/flex-development/docast/commit/befe7cf3f4caeb6ceb002aaaf67829b36e4999e2)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.13.0 to 3.0.0 ([#734](https://github.com/flex-development/docast/issues/734))
- [[`c65b4f1`](https://github.com/flex-development/docast/commit/c65b4f124689b62543615a432380a86c46cbc00a)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.3.0 to 2.4.0 ([#568](https://github.com/flex-development/docast/issues/568))
- [[`fae65b0`](https://github.com/flex-development/docast/commit/fae65b0f231945572cb75988fac5f1cd7549fc56)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.4.0 to 2.6.1 ([#579](https://github.com/flex-development/docast/issues/579))
- [[`21c5be8`](https://github.com/flex-development/docast/commit/21c5be8274f04c9e6547039fadfeca1411a9c3d0)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.6.1 to 2.6.2 ([#592](https://github.com/flex-development/docast/issues/592))
- [[`94350bb`](https://github.com/flex-development/docast/commit/94350bb9f7d4d8a70f47e4677d6f955a292aab18)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.6.2 to 2.6.4 ([#600](https://github.com/flex-development/docast/issues/600))
- [[`7679a96`](https://github.com/flex-development/docast/commit/7679a96cf31b541c1c285c05a2dc85f7dbf9e66e)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.6.4 to 2.7.1 ([#611](https://github.com/flex-development/docast/issues/611))
- [[`c8d216e`](https://github.com/flex-development/docast/commit/c8d216e83049dc52d3771eab924104a0068bfa9f)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.7.1 to 2.7.2 ([#614](https://github.com/flex-development/docast/issues/614))
- [[`b2d301a`](https://github.com/flex-development/docast/commit/b2d301a7265328639f20f264eca60483ee1ba979)] **deps-dev:** Bump @stylistic/eslint-plugin from 2.7.2 to 2.8.0 ([#622](https://github.com/flex-development/docast/issues/622))
- [[`6eee6f2`](https://github.com/flex-development/docast/commit/6eee6f2907c8b2ccb69030278e4e3cd285a88db2)] **deps-dev:** bump @stylistic/eslint-plugin from 2.8.0 to 2.9.0 ([#654](https://github.com/flex-development/docast/issues/654))
- [[`fed3d0a`](https://github.com/flex-development/docast/commit/fed3d0a7118859858c0f0c69fb2abe8543b46cfd)] **deps-dev:** bump @stylistic/eslint-plugin from 2.9.0 to 2.10.1 ([#690](https://github.com/flex-development/docast/issues/690))
- [[`9837e14`](https://github.com/flex-development/docast/commit/9837e1410b3f8bd6a1f56b3bfc19524463cc43c1)] **deps-dev:** Bump @stylistic/eslint-plugin from 3.0.0 to 3.0.1 ([#737](https://github.com/flex-development/docast/issues/737))
- [[`a3182d6`](https://github.com/flex-development/docast/commit/a3182d67531f7152525a4c1798b6677be7346f23)] **deps-dev:** Bump @stylistic/eslint-plugin from 3.0.1 to 3.1.0 ([#750](https://github.com/flex-development/docast/issues/750))
- [[`4cd50b0`](https://github.com/flex-development/docast/commit/4cd50b05c4e0b2100bfdce63ac020ad9cdfab46a)] **deps-dev:** Bump @stylistic/eslint-plugin from 3.1.0 to 4.0.1 ([#759](https://github.com/flex-development/docast/issues/759))
- [[`e4e0ff6`](https://github.com/flex-development/docast/commit/e4e0ff692bb4a0db3990a1a9a544c8f1dc443a9e)] **deps-dev:** Bump cspell from 8.10.4 to 8.11.0 ([#546](https://github.com/flex-development/docast/issues/546))
- [[`c4fe186`](https://github.com/flex-development/docast/commit/c4fe186baa7ceabc50d96bd60dd92cc93f188246)] **deps-dev:** Bump cspell from 8.11.0 to 8.12.1 ([#556](https://github.com/flex-development/docast/issues/556))
- [[`7c7977e`](https://github.com/flex-development/docast/commit/7c7977e3229acb2f1552d5f2ecd175df824fc183)] **deps-dev:** Bump cspell from 8.12.1 to 8.13.1 ([#578](https://github.com/flex-development/docast/issues/578))
- [[`2d2c049`](https://github.com/flex-development/docast/commit/2d2c049455bf201164448149b90ea0f44810d272)] **deps-dev:** Bump cspell from 8.13.1 to 8.13.2 ([#589](https://github.com/flex-development/docast/issues/589))
- [[`a45ae11`](https://github.com/flex-development/docast/commit/a45ae112289b1823c43026e0138533e0877868b5)] **deps-dev:** Bump cspell from 8.13.2 to 8.13.3 ([#596](https://github.com/flex-development/docast/issues/596))
- [[`68fbf22`](https://github.com/flex-development/docast/commit/68fbf22eadf5273590513067e103c24c2533c508)] **deps-dev:** Bump cspell from 8.13.3 to 8.14.1 ([#601](https://github.com/flex-development/docast/issues/601))
- [[`5df4e78`](https://github.com/flex-development/docast/commit/5df4e789e437d80c7b7611d5971a337fb4418c8d)] **deps-dev:** Bump cspell from 8.14.1 to 8.14.2 ([#604](https://github.com/flex-development/docast/issues/604))
- [[`3c42fa3`](https://github.com/flex-development/docast/commit/3c42fa3fc86e22d052816b354879a5333337b013)] **deps-dev:** Bump cspell from 8.14.2 to 8.14.4 ([#635](https://github.com/flex-development/docast/issues/635))
- [[`94b91bd`](https://github.com/flex-development/docast/commit/94b91bd0dc5beb9f64c9af4e7760d49754b68bed)] **deps-dev:** bump cspell from 8.14.4 to 8.15.0 ([#665](https://github.com/flex-development/docast/issues/665))
- [[`33f43d2`](https://github.com/flex-development/docast/commit/33f43d20ee62fc8ce9b11f4ed6b644159c1a116a)] **deps-dev:** bump cspell from 8.15.0 to 8.15.2 ([#667](https://github.com/flex-development/docast/issues/667))
- [[`cb838b3`](https://github.com/flex-development/docast/commit/cb838b30259a11bab4a7b03963dee7e836031e9b)] **deps-dev:** bump cspell from 8.15.2 to 8.15.3 ([#671](https://github.com/flex-development/docast/issues/671))
- [[`755ad3d`](https://github.com/flex-development/docast/commit/755ad3d5cb790415b033affd1070db440717ca6d)] **deps-dev:** bump cspell from 8.15.3 to 8.15.4 ([#673](https://github.com/flex-development/docast/issues/673))
- [[`1f74827`](https://github.com/flex-development/docast/commit/1f74827e5d4975bbe4ba1da3b4e98fa865bdd006)] **deps-dev:** bump cspell from 8.15.4 to 8.15.5 ([#689](https://github.com/flex-development/docast/issues/689))
- [[`76bfce4`](https://github.com/flex-development/docast/commit/76bfce4bac7fb5427f4550e55822eb275dac9718)] **deps-dev:** bump cspell from 8.15.5 to 8.15.7 ([#692](https://github.com/flex-development/docast/issues/692))
- [[`453c43e`](https://github.com/flex-development/docast/commit/453c43e24b9821d9d02ec4f8e16d6e0152f9c6fd)] **deps-dev:** bump cspell from 8.15.7 to 8.16.0 ([#696](https://github.com/flex-development/docast/issues/696))
- [[`1221684`](https://github.com/flex-development/docast/commit/1221684f774a16614b0ca9e99ae5f183995d536b)] **deps-dev:** Bump cspell from 8.17.2 to 8.17.3 ([#736](https://github.com/flex-development/docast/issues/736))
- [[`75ab303`](https://github.com/flex-development/docast/commit/75ab3033509c01f62baf7f51eb74d2565b476fc0)] **deps-dev:** Bump debug from 4.3.5 to 4.3.6 ([#570](https://github.com/flex-development/docast/issues/570))
- [[`00a3372`](https://github.com/flex-development/docast/commit/00a33728e78ae1c0451b0c6f1496ff51b9d7395f)] **deps-dev:** Bump debug from 4.3.6 to 4.3.7 ([#618](https://github.com/flex-development/docast/issues/618))
- [[`54c7cf5`](https://github.com/flex-development/docast/commit/54c7cf5cb9285d7cab99357140a980f4b7adb8db)] **deps-dev:** bump dprint from 0.47.2 to 0.47.4 ([#676](https://github.com/flex-development/docast/issues/676))
- [[`7d80880`](https://github.com/flex-development/docast/commit/7d80880ebd345e4f9d89d073a4cbdc7ed27ecaa7)] **deps-dev:** bump dprint from 0.47.4 to 0.47.5 ([#683](https://github.com/flex-development/docast/issues/683))
- [[`e231589`](https://github.com/flex-development/docast/commit/e231589bdb708fc7e9062b0487a6f275af43da4c)] **deps-dev:** Bump dprint from 0.48.0 to 0.49.0 ([#740](https://github.com/flex-development/docast/issues/740))
- [[`60c3bf1`](https://github.com/flex-development/docast/commit/60c3bf17d972dd089dbdab82a7935a0916f755bf)] **deps-dev:** Bump editorconfig from 2.0.0 to 2.0.1 ([#744](https://github.com/flex-development/docast/issues/744))
- [[`acbdd5e`](https://github.com/flex-development/docast/commit/acbdd5e559f35df766b3d8bf21472792cec033aa)] **deps-dev:** Bump esbuild from 0.23.0 to 0.23.1 ([#602](https://github.com/flex-development/docast/issues/602))
- [[`988235b`](https://github.com/flex-development/docast/commit/988235b8e078ba30e1b86a6c321b11df1fb11a4c)] **deps-dev:** Bump esbuild from 0.23.1 to 0.24.0 ([#639](https://github.com/flex-development/docast/issues/639))
- [[`5784de5`](https://github.com/flex-development/docast/commit/5784de5777555a79c4e8417a6873e92b7fcb9b64)] **deps-dev:** Bump eslint from 9.20.0 to 9.20.1 in the eslint group ([#749](https://github.com/flex-development/docast/issues/749))
- [[`51c972e`](https://github.com/flex-development/docast/commit/51c972ec5ddde1ce71ba2bb37cbee9f3f54fbc2e)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.6.1 to 3.6.3 ([#609](https://github.com/flex-development/docast/issues/609))
- [[`5396d0b`](https://github.com/flex-development/docast/commit/5396d0b94cf37424fa9e02c59eced4a3053a9b0b)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.7.0 to 3.8.0 ([#753](https://github.com/flex-development/docast/issues/753))
- [[`ae2a7db`](https://github.com/flex-development/docast/commit/ae2a7db569abf0b7d32303aea0addb0b730a3872)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.8.0 to 3.8.3 ([#760](https://github.com/flex-development/docast/issues/760))
- [[`15ab8e2`](https://github.com/flex-development/docast/commit/15ab8e27577cdccb3d4252511725ff1f8cf88233)] **deps-dev:** Bump eslint-plugin-import from 2.29.1 to 2.30.0 ([#616](https://github.com/flex-development/docast/issues/616))
- [[`460e45d`](https://github.com/flex-development/docast/commit/460e45dc1e4779cab90ee0a50a9b7610a459a5b7)] **deps-dev:** bump eslint-plugin-import from 2.30.0 to 2.31.0 ([#651](https://github.com/flex-development/docast/issues/651))
- [[`ac0bd9e`](https://github.com/flex-development/docast/commit/ac0bd9e2792d0b899baddefd73dc7019be94f043)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.10.2 to 48.11.0 ([#580](https://github.com/flex-development/docast/issues/580))
- [[`31e742e`](https://github.com/flex-development/docast/commit/31e742ec61d5705a78ac831a0a4f2ff9029f74fe)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.11.0 to 49.0.0 ([#585](https://github.com/flex-development/docast/issues/585))
- [[`69e2472`](https://github.com/flex-development/docast/commit/69e24723c1c4f708975e20449fd7e0d77b6396f5)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.7.0 to 48.8.3 ([#552](https://github.com/flex-development/docast/issues/552))
- [[`875960f`](https://github.com/flex-development/docast/commit/875960fb34829c8bfb748a06fd126104b2fee95c)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.8.3 to 48.10.2 ([#572](https://github.com/flex-development/docast/issues/572))
- [[`56b2243`](https://github.com/flex-development/docast/commit/56b2243d2ba42fea1b8a2c28fb867bd8b2de1531)] **deps-dev:** Bump eslint-plugin-jsdoc from 49.0.0 to 50.0.0 ([#590](https://github.com/flex-development/docast/issues/590))
- [[`e4f557c`](https://github.com/flex-development/docast/commit/e4f557c39ec949329f3bf2ae226313001fcecccd)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.0.0 to 50.0.1 ([#594](https://github.com/flex-development/docast/issues/594))
- [[`a2018a3`](https://github.com/flex-development/docast/commit/a2018a3f8fc0a355ed321aa1c48c4b2e08cc3612)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.0.1 to 50.2.1 ([#598](https://github.com/flex-development/docast/issues/598))
- [[`0bdd407`](https://github.com/flex-development/docast/commit/0bdd40740ab6d1e3508ca0f4d386a10a6a932d95)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.2.1 to 50.2.2 ([#599](https://github.com/flex-development/docast/issues/599))
- [[`cdf574c`](https://github.com/flex-development/docast/commit/cdf574ca216e7f330db1d0250154a62d723a8ba4)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.2.2 to 50.2.3 ([#630](https://github.com/flex-development/docast/issues/630))
- [[`07b0aac`](https://github.com/flex-development/docast/commit/07b0aaccef3b1ec9acd45ee54344cb68bdfafb43)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.2.3 to 50.2.4 ([#636](https://github.com/flex-development/docast/issues/636))
- [[`633d788`](https://github.com/flex-development/docast/commit/633d78801b5e4745ead2a694ea76a35335c205f6)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.2.4 to 50.2.5 ([#643](https://github.com/flex-development/docast/issues/643))
- [[`b66878a`](https://github.com/flex-development/docast/commit/b66878af06675ab11c2a46289578cd40b420927a)] **deps-dev:** bump eslint-plugin-jsdoc from 50.2.5 to 50.3.0 ([#645](https://github.com/flex-development/docast/issues/645))
- [[`1b52afb`](https://github.com/flex-development/docast/commit/1b52afbb8230bfdac2946e090b6faf2880e7d226)] **deps-dev:** bump eslint-plugin-jsdoc from 50.3.0 to 50.3.1 ([#649](https://github.com/flex-development/docast/issues/649))
- [[`3fb6b66`](https://github.com/flex-development/docast/commit/3fb6b66d7480875f4b10e491c04813fe52d69850)] **deps-dev:** bump eslint-plugin-jsdoc from 50.3.1 to 50.3.2 ([#666](https://github.com/flex-development/docast/issues/666))
- [[`5614b28`](https://github.com/flex-development/docast/commit/5614b285182f1f66b83c71eea9b6bf49cb99112f)] **deps-dev:** bump eslint-plugin-jsdoc from 50.3.2 to 50.4.1 ([#670](https://github.com/flex-development/docast/issues/670))
- [[`6a2d266`](https://github.com/flex-development/docast/commit/6a2d266872d925705315fb194ee9dcebc023b9a3)] **deps-dev:** bump eslint-plugin-jsdoc from 50.4.1 to 50.4.3 ([#674](https://github.com/flex-development/docast/issues/674))
- [[`9ccc862`](https://github.com/flex-development/docast/commit/9ccc86292976ffc3972e3b052b9214948cbac4de)] **deps-dev:** bump eslint-plugin-jsdoc from 50.6.1 to 50.6.2 ([#721](https://github.com/flex-development/docast/issues/721))
- [[`2458af6`](https://github.com/flex-development/docast/commit/2458af68d46f8b19d173a2f0e51b1c23d8826fc6)] **deps-dev:** Bump eslint-plugin-jsdoc from 50.6.2 to 50.6.3 ([#730](https://github.com/flex-development/docast/issues/730))
- [[`107d65e`](https://github.com/flex-development/docast/commit/107d65e39e8957e4e6c4488d3384bac107511a01)] **deps-dev:** bump eslint-plugin-jsonc from 2.18.2 to 2.19.0 ([#727](https://github.com/flex-development/docast/issues/727))
- [[`b711858`](https://github.com/flex-development/docast/commit/b7118581e7aab9675b3b9686a0f1ff22012b2100)] **deps-dev:** Bump eslint-plugin-jsonc from 2.19.0 to 2.19.1 ([#735](https://github.com/flex-development/docast/issues/735))
- [[`eeea6ba`](https://github.com/flex-development/docast/commit/eeea6ba4d41391e27c526098142859de8c8204cf)] **deps-dev:** Bump eslint-plugin-n from 17.10.0 to 17.10.1 ([#565](https://github.com/flex-development/docast/issues/565))
- [[`98efacd`](https://github.com/flex-development/docast/commit/98efacdcfaa379167c7ae8f42e15c7c8da6de158)] **deps-dev:** Bump eslint-plugin-n from 17.10.1 to 17.10.2 ([#582](https://github.com/flex-development/docast/issues/582))
- [[`9e30661`](https://github.com/flex-development/docast/commit/9e306614e608e54c176bef59a6c2a9339f19ce32)] **deps-dev:** Bump eslint-plugin-n from 17.10.2 to 17.10.3 ([#634](https://github.com/flex-development/docast/issues/634))
- [[`9e0525c`](https://github.com/flex-development/docast/commit/9e0525c68667d34239fe68eed68f54935995ab59)] **deps-dev:** bump eslint-plugin-n from 17.10.3 to 17.11.1 ([#664](https://github.com/flex-development/docast/issues/664))
- [[`9b86fdd`](https://github.com/flex-development/docast/commit/9b86fddf29ad569cc00827d34972ebe83cd6b18c)] **deps-dev:** bump eslint-plugin-n from 17.11.1 to 17.12.0 ([#687](https://github.com/flex-development/docast/issues/687))
- [[`4c45d65`](https://github.com/flex-development/docast/commit/4c45d65307d761c405385fff285358dc7a775a65)] **deps-dev:** bump eslint-plugin-n from 17.12.0 to 17.13.0 ([#695](https://github.com/flex-development/docast/issues/695))
- [[`9d29281`](https://github.com/flex-development/docast/commit/9d29281647b7e3afa9ee0741a685cfdfa490279d)] **deps-dev:** Bump eslint-plugin-n from 17.9.0 to 17.10.0 ([#562](https://github.com/flex-development/docast/issues/562))
- [[`bbc8112`](https://github.com/flex-development/docast/commit/bbc8112e51ac2ce8c4ce83ed9642e96396e7faf0)] **deps-dev:** Bump eslint-plugin-promise from 6.4.0 to 6.6.0 ([#551](https://github.com/flex-development/docast/issues/551))
- [[`502b433`](https://github.com/flex-development/docast/commit/502b433ddee0c71e523c46267c259fa8119936f2)] **deps-dev:** Bump eslint-plugin-promise from 6.6.0 to 7.0.0 ([#558](https://github.com/flex-development/docast/issues/558))
- [[`1aff266`](https://github.com/flex-development/docast/commit/1aff266ba6e67401f1f5f5231f95c30c0ea24c3e)] **deps-dev:** Bump eslint-plugin-promise from 7.0.0 to 7.1.0 ([#586](https://github.com/flex-development/docast/issues/586))
- [[`6b3c39e`](https://github.com/flex-development/docast/commit/6b3c39e53b7f05abe5a170052bf1660a017a05a4)] **deps-dev:** Bump eslint-plugin-unicorn from 54.0.0 to 55.0.0 ([#560](https://github.com/flex-development/docast/issues/560))
- [[`5ec7352`](https://github.com/flex-development/docast/commit/5ec7352a4dee88e86abcdd6ae6060234f91653df)] **deps-dev:** bump eslint-plugin-unicorn from 55.0.0 to 56.0.0 ([#652](https://github.com/flex-development/docast/issues/652))
- [[`e1f5492`](https://github.com/flex-development/docast/commit/e1f54922f5ae50178e8654292725f2968ddc1c78)] **deps-dev:** bump eslint-plugin-yml from 1.14.0 to 1.15.0 ([#688](https://github.com/flex-development/docast/issues/688))
- [[`75be90b`](https://github.com/flex-development/docast/commit/75be90beb5e68e8b8c9db52476d778403955a0d2)] **deps-dev:** Bump eslint-plugin-yml from 1.16.0 to 1.17.0 ([#756](https://github.com/flex-development/docast/issues/756))
- [[`b90fab6`](https://github.com/flex-development/docast/commit/b90fab6b1acc8053c2313b3166231201d3169d5c)] **deps-dev:** bump globals from 15.10.0 to 15.11.0 ([#659](https://github.com/flex-development/docast/issues/659))
- [[`93e32af`](https://github.com/flex-development/docast/commit/93e32afddad4ce019adabee0850eae4c663c6592)] **deps-dev:** bump globals from 15.11.0 to 15.12.0 ([#694](https://github.com/flex-development/docast/issues/694))
- [[`173b5d1`](https://github.com/flex-development/docast/commit/173b5d1b7d6072d8b3f87ccf2d4484627b9af014)] **deps-dev:** Bump globals from 15.14.0 to 15.15.0 ([#751](https://github.com/flex-development/docast/issues/751))
- [[`427b511`](https://github.com/flex-development/docast/commit/427b511dc60042c3f0ca9ecb7680072e5effa3d4)] **deps-dev:** Bump globals from 15.8.0 to 15.9.0 ([#577](https://github.com/flex-development/docast/issues/577))
- [[`96154f1`](https://github.com/flex-development/docast/commit/96154f10311b83ab33d1de90a622fd6590c7f2e5)] **deps-dev:** bump globals from 15.9.0 to 15.10.0 ([#648](https://github.com/flex-development/docast/issues/648))
- [[`87272f6`](https://github.com/flex-development/docast/commit/87272f6fc554dff93585e62243c4b6139e005ff5)] **deps-dev:** Bump husky from 9.0.11 to 9.1.0 ([#547](https://github.com/flex-development/docast/issues/547))
- [[`656843e`](https://github.com/flex-development/docast/commit/656843eb2a6bddbb4626a653e344a268e7eae46e)] **deps-dev:** Bump husky from 9.1.0 to 9.1.1 ([#549](https://github.com/flex-development/docast/issues/549))
- [[`bf72949`](https://github.com/flex-development/docast/commit/bf7294923f4ba58a0b91c5546bcc5e706e9dc324)] **deps-dev:** Bump husky from 9.1.1 to 9.1.2 ([#561](https://github.com/flex-development/docast/issues/561))
- [[`525d432`](https://github.com/flex-development/docast/commit/525d432ed2d856f93f95e2a6efd77efbaaee433b)] **deps-dev:** Bump husky from 9.1.2 to 9.1.3 ([#566](https://github.com/flex-development/docast/issues/566))
- [[`ac3042d`](https://github.com/flex-development/docast/commit/ac3042daea322a7bfe09552af9122bd9755f8485)] **deps-dev:** Bump husky from 9.1.3 to 9.1.4 ([#575](https://github.com/flex-development/docast/issues/575))
- [[`c04111d`](https://github.com/flex-development/docast/commit/c04111dcb308a5e3a2d9404d69453ec921c11e32)] **deps-dev:** Bump husky from 9.1.4 to 9.1.5 ([#605](https://github.com/flex-development/docast/issues/605))
- [[`4449e96`](https://github.com/flex-development/docast/commit/4449e96535464cb05154f3bb3a25d5e2430e279b)] **deps-dev:** Bump husky from 9.1.5 to 9.1.6 ([#627](https://github.com/flex-development/docast/issues/627))
- [[`ae1e291`](https://github.com/flex-development/docast/commit/ae1e291f30e054c1a094326890325addb6588d5c)] **deps-dev:** Bump lint-staged from 15.2.7 to 15.2.8 ([#581](https://github.com/flex-development/docast/issues/581))
- [[`0f9acad`](https://github.com/flex-development/docast/commit/0f9acada7ef16fbee34bd87bfbadfbd70082bac5)] **deps-dev:** Bump lint-staged from 15.2.8 to 15.2.9 ([#595](https://github.com/flex-development/docast/issues/595))
- [[`e305f19`](https://github.com/flex-development/docast/commit/e305f19e261dde3a46ab797d730a1f8bd87dad6b)] **deps-dev:** Bump lint-staged from 15.2.9 to 15.2.10 ([#613](https://github.com/flex-development/docast/issues/613))
- [[`f27169d`](https://github.com/flex-development/docast/commit/f27169da4bca79840d8ac0a417642cca9c6f9c3b)] **deps-dev:** Bump prettier from 3.3.2 to 3.3.3 ([#544](https://github.com/flex-development/docast/issues/544))
- [[`f5a158d`](https://github.com/flex-development/docast/commit/f5a158d7b3a8578da4d02474fd25df290b157053)] **deps-dev:** Bump prettier from 3.4.2 to 3.5.0 ([#746](https://github.com/flex-development/docast/issues/746))
- [[`bf86256`](https://github.com/flex-development/docast/commit/bf862566ff93e1f38a6bbc995e1a75c965d4f7e1)] **deps-dev:** Bump prettier from 3.5.0 to 3.5.1 ([#752](https://github.com/flex-development/docast/issues/752))
- [[`515a589`](https://github.com/flex-development/docast/commit/515a589302472fcc730ef1b12548f3d13cbc819d)] **deps-dev:** bump remark-directive from 3.0.0 to 3.0.1 in the remark group ([#725](https://github.com/flex-development/docast/issues/725))
- [[`72df17d`](https://github.com/flex-development/docast/commit/72df17d281075a33f5d5504ee3820ef4fb25691b)] **deps-dev:** Bump remark-gfm from 4.0.0 to 4.0.1 in the remark group ([#747](https://github.com/flex-development/docast/issues/747))
- [[`f930fe5`](https://github.com/flex-development/docast/commit/f930fe55b23237b514f0881cb4bd5121aeb5c0c6)] **deps-dev:** Bump the commitlint group with 2 updates ([#626](https://github.com/flex-development/docast/issues/626))
- [[`4304df3`](https://github.com/flex-development/docast/commit/4304df357890fa54931be777e4db65783a3d4589)] **deps-dev:** Bump the eslint group across 1 directory with 2 updates ([#778](https://github.com/flex-development/docast/issues/778))
- [[`18e3fc7`](https://github.com/flex-development/docast/commit/18e3fc7ceb9f6fe219f765b2dd144b782279bffa)] **deps-dev:** Bump the eslint group with 2 updates ([#563](https://github.com/flex-development/docast/issues/563))
- [[`f198693`](https://github.com/flex-development/docast/commit/f19869399934ae31a1f34883a91a3754c5a5402c)] **deps-dev:** Bump the eslint group with 2 updates ([#593](https://github.com/flex-development/docast/issues/593))
- [[`58c9a50`](https://github.com/flex-development/docast/commit/58c9a50e0b90cf509f7b0c832b4e285023e5db82)] **deps-dev:** Bump the eslint group with 2 updates ([#606](https://github.com/flex-development/docast/issues/606))
- [[`b439e2f`](https://github.com/flex-development/docast/commit/b439e2f0613e185c79dfde2c9ba3fe7b106579ea)] **deps-dev:** Bump the eslint group with 2 updates ([#619](https://github.com/flex-development/docast/issues/619))
- [[`72fdca3`](https://github.com/flex-development/docast/commit/72fdca3cf508b0ec52a10b069ceefe8610bff234)] **deps-dev:** Bump the eslint group with 2 updates ([#638](https://github.com/flex-development/docast/issues/638))
- [[`6333d8a`](https://github.com/flex-development/docast/commit/6333d8aa4d0a6275906709f65c03d773e4f5f632)] **deps-dev:** Bump the eslint group with 2 updates ([#641](https://github.com/flex-development/docast/issues/641))
- [[`31c8352`](https://github.com/flex-development/docast/commit/31c83524009a311899cfefa24d3ca038c10e0a91)] **deps-dev:** bump the eslint group with 2 updates ([#653](https://github.com/flex-development/docast/issues/653))
- [[`ebfa76c`](https://github.com/flex-development/docast/commit/ebfa76ce901983fa7cc581a9d2ee76d141e603e7)] **deps-dev:** bump the eslint group with 2 updates ([#675](https://github.com/flex-development/docast/issues/675))
- [[`0329ecb`](https://github.com/flex-development/docast/commit/0329ecb13e618e57378f863e2efbb25d96c316b0)] **deps-dev:** bump the eslint group with 2 updates ([#691](https://github.com/flex-development/docast/issues/691))
- [[`54c2a8b`](https://github.com/flex-development/docast/commit/54c2a8b2471f929f88cfb5bd7e9ee94edaec774c)] **deps-dev:** Bump the eslint group with 2 updates ([#729](https://github.com/flex-development/docast/issues/729))
- [[`9650507`](https://github.com/flex-development/docast/commit/965050784a63825e36d6333f2a44cc6065af230c)] **deps-dev:** Bump the eslint group with 2 updates ([#745](https://github.com/flex-development/docast/issues/745))
- [[`e1488a1`](https://github.com/flex-development/docast/commit/e1488a1071f86416eecb3136c6ac013a6ec7209b)] **deps-dev:** Bump the remark group with 63 updates ([#731](https://github.com/flex-development/docast/issues/731))
- [[`ecbc2f0`](https://github.com/flex-development/docast/commit/ecbc2f0910467e5bb7db6a95b7375afcb8f32f20)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#543](https://github.com/flex-development/docast/issues/543))
- [[`c73b153`](https://github.com/flex-development/docast/commit/c73b153ea5a0a0c1150fa1764fb8325f39d4970f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#548](https://github.com/flex-development/docast/issues/548))
- [[`683ec8b`](https://github.com/flex-development/docast/commit/683ec8b846f25bf52ba3caedaf95bca73e072b8e)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#550](https://github.com/flex-development/docast/issues/550))
- [[`f0aa05a`](https://github.com/flex-development/docast/commit/f0aa05a0521480a84c28e36598ba5137bf57bbf2)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#553](https://github.com/flex-development/docast/issues/553))
- [[`df6792e`](https://github.com/flex-development/docast/commit/df6792ef77268a45dbfe8375f15281a8bb5f03e7)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#557](https://github.com/flex-development/docast/issues/557))
- [[`180bc93`](https://github.com/flex-development/docast/commit/180bc930309e7eab311d97deefd6d6d652c25c5f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#559](https://github.com/flex-development/docast/issues/559))
- [[`18070b5`](https://github.com/flex-development/docast/commit/18070b5388982bca2080f6a0b26fef47685b2546)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#564](https://github.com/flex-development/docast/issues/564))
- [[`c45c935`](https://github.com/flex-development/docast/commit/c45c935299a82eb06f9adb269fb82244d94f5d66)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#567](https://github.com/flex-development/docast/issues/567))
- [[`bc529bb`](https://github.com/flex-development/docast/commit/bc529bbf7b92528f90a7681a6a04515aa67ea8c5)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#571](https://github.com/flex-development/docast/issues/571))
- [[`54326d6`](https://github.com/flex-development/docast/commit/54326d624330355e62bcc84c57d5ff1d6507cc16)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#573](https://github.com/flex-development/docast/issues/573))
- [[`d74f7e4`](https://github.com/flex-development/docast/commit/d74f7e4548f7dfb721b17d8e99532ef15606d31c)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#584](https://github.com/flex-development/docast/issues/584))
- [[`c7e68bf`](https://github.com/flex-development/docast/commit/c7e68bf57b2ab5b3293126ef952e572e1e473920)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#597](https://github.com/flex-development/docast/issues/597))
- [[`41c2fe2`](https://github.com/flex-development/docast/commit/41c2fe271dfd23109804984a2184ddf353ef0c1d)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#603](https://github.com/flex-development/docast/issues/603))
- [[`33a9756`](https://github.com/flex-development/docast/commit/33a97569ee60d760cad4cd51607678e9d4439a43)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#608](https://github.com/flex-development/docast/issues/608))
- [[`0a13d2b`](https://github.com/flex-development/docast/commit/0a13d2b70113bc6750da39f103e7251a297b2d8b)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#615](https://github.com/flex-development/docast/issues/615))
- [[`e0c6d4d`](https://github.com/flex-development/docast/commit/e0c6d4dc78ae31528bc48fb836a5f0b36dc1701f)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#621](https://github.com/flex-development/docast/issues/621))
- [[`e6a8520`](https://github.com/flex-development/docast/commit/e6a85202461c4ef2d28c69159edad45b8a3685b7)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#631](https://github.com/flex-development/docast/issues/631))
- [[`0bdc373`](https://github.com/flex-development/docast/commit/0bdc373dbfb27420044c012eb2672d4b6b572db7)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#642](https://github.com/flex-development/docast/issues/642))
- [[`dc3a263`](https://github.com/flex-development/docast/commit/dc3a26372d14c2bfbc33928d6aac72830d11d6fb)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#646](https://github.com/flex-development/docast/issues/646))
- [[`66f53f0`](https://github.com/flex-development/docast/commit/66f53f09fa1b2b8e8afdf229e8cc769974827120)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#656](https://github.com/flex-development/docast/issues/656))
- [[`0151aa5`](https://github.com/flex-development/docast/commit/0151aa5544e49a55532751f4dc8fad4cc9abc773)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#668](https://github.com/flex-development/docast/issues/668))
- [[`eec93e4`](https://github.com/flex-development/docast/commit/eec93e403cdbb401182ff72f587885f8b196c898)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#672](https://github.com/flex-development/docast/issues/672))
- [[`eabbd47`](https://github.com/flex-development/docast/commit/eabbd47dc0fd128f92ab0f3c07e815f6670447cb)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#677](https://github.com/flex-development/docast/issues/677))
- [[`8a9a23d`](https://github.com/flex-development/docast/commit/8a9a23d153e1ef2808aa46099aca51b9ac18625d)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#684](https://github.com/flex-development/docast/issues/684))
- [[`f686088`](https://github.com/flex-development/docast/commit/f686088281bca30ec268dd79d1fe960a8f024b74)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#686](https://github.com/flex-development/docast/issues/686))
- [[`b8bc99c`](https://github.com/flex-development/docast/commit/b8bc99c21200150fdf286f37d23cd46ef4adcbed)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#693](https://github.com/flex-development/docast/issues/693))
- [[`30b5dc0`](https://github.com/flex-development/docast/commit/30b5dc0b734da3fbf0a82507013c7d62bafda0bb)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#718](https://github.com/flex-development/docast/issues/718))
- [[`c5fdaa6`](https://github.com/flex-development/docast/commit/c5fdaa6e11091f4ed0757cbf519ba94cb35fe8a4)] **deps-dev:** bump the typescript-eslint group with 3 updates ([#722](https://github.com/flex-development/docast/issues/722))
- [[`f545d9d`](https://github.com/flex-development/docast/commit/f545d9dc499d2497d86159619445ec5e81218358)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#732](https://github.com/flex-development/docast/issues/732))
- [[`75156aa`](https://github.com/flex-development/docast/commit/75156aaccf991799530b2d3e48d61df0db79b285)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#741](https://github.com/flex-development/docast/issues/741))
- [[`e25e6c9`](https://github.com/flex-development/docast/commit/e25e6c9c69d577c008a4ca7e678de48bacd32654)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#748](https://github.com/flex-development/docast/issues/748))
- [[`77d3c7a`](https://github.com/flex-development/docast/commit/77d3c7a8ffb544e6102bea9c2f0d657712aecba3)] **deps-dev:** Bump the typescript-eslint group with 3 updates ([#755](https://github.com/flex-development/docast/issues/755))
- [[`26e9ed2`](https://github.com/flex-development/docast/commit/26e9ed210ee35dea1a8a73d1195052a39646c708)] **deps-dev:** bump the vitest group with 2 updates ([#719](https://github.com/flex-development/docast/issues/719))
- [[`340ce8a`](https://github.com/flex-development/docast/commit/340ce8a2dd5ee178d62da053c6bce6efa136e293)] **deps-dev:** bump the vitest group with 2 updates ([#720](https://github.com/flex-development/docast/issues/720))
- [[`87c1195`](https://github.com/flex-development/docast/commit/87c11956e19c8ee02a19f7f4824159130ff5be34)] **deps-dev:** bump the vitest group with 2 updates ([#724](https://github.com/flex-development/docast/issues/724))
- [[`bf2cb0c`](https://github.com/flex-development/docast/commit/bf2cb0c4ec3eeda5c157e18880947d5a1a5e80dd)] **deps-dev:** bump the vitest group with 2 updates ([#726](https://github.com/flex-development/docast/issues/726))
- [[`7e145f9`](https://github.com/flex-development/docast/commit/7e145f9cf3029108c6b62d4497271cf2f7124413)] **deps-dev:** Bump the vitest group with 2 updates ([#742](https://github.com/flex-development/docast/issues/742))
- [[`15873ce`](https://github.com/flex-development/docast/commit/15873cea3eadc7467bbb9c7ffd30092349817b6f)] **deps-dev:** Bump the vitest group with 2 updates ([#758](https://github.com/flex-development/docast/issues/758))
- [[`8bae009`](https://github.com/flex-development/docast/commit/8bae00901fb47b211af068d55c023e4084e1c147)] **deps-dev:** Bump trash-cli from 5.0.0 to 6.0.0 ([#576](https://github.com/flex-development/docast/issues/576))
- [[`5f4a701`](https://github.com/flex-development/docast/commit/5f4a7019edd88cf96fd362fc688ba95e01aab79c)] **deps-dev:** Bump vitest from 2.0.2 to 2.0.3 in the vitest group ([#545](https://github.com/flex-development/docast/issues/545))
- [[`4c8ea9f`](https://github.com/flex-development/docast/commit/4c8ea9fa432f7a1c7eeb60bf38e05f3ba4704d26)] **deps-dev:** Bump vitest from 2.0.3 to 2.0.4 in the vitest group ([#554](https://github.com/flex-development/docast/issues/554))
- [[`8146544`](https://github.com/flex-development/docast/commit/81465440fc15d216d1228ffc4508090196c3ade1)] **deps-dev:** Bump vitest from 2.0.4 to 2.0.5 in the vitest group ([#574](https://github.com/flex-development/docast/issues/574))
- [[`7c2e435`](https://github.com/flex-development/docast/commit/7c2e43539c0af9fa5bd8c81a547dae6ccf399ec4)] **deps-dev:** Bump vitest from 2.0.5 to 2.1.0 in the vitest group ([#628](https://github.com/flex-development/docast/issues/628))
- [[`d1e97a4`](https://github.com/flex-development/docast/commit/d1e97a43e2a8bf5fd7ee95bcf2d43e54c503d631)] **deps-dev:** Bump vitest from 2.1.0 to 2.1.1 in the vitest group ([#629](https://github.com/flex-development/docast/issues/629))
- [[`44fc2ab`](https://github.com/flex-development/docast/commit/44fc2ab38a6a90338689b8aaff9ff9553c8a41bc)] **deps-dev:** bump vitest from 2.1.1 to 2.1.2 in the vitest group ([#650](https://github.com/flex-development/docast/issues/650))
- [[`59d1445`](https://github.com/flex-development/docast/commit/59d14454700341e0a8a305279ff0f861803e27bd)] **deps-dev:** bump vitest from 2.1.2 to 2.1.3 in the vitest group ([#669](https://github.com/flex-development/docast/issues/669))
- [[`e572d60`](https://github.com/flex-development/docast/commit/e572d60c147e5d27bfe47496c68bca7c9488b670)] **deps:** Bump js-yaml from 4.1.0 to 4.1.1 ([#816](https://github.com/flex-development/docast/issues/816))
- [[`84b3384`](https://github.com/flex-development/docast/commit/84b3384f0f28169838617eec5f47da27f36ff77a)] **deps:** bump lodash from 4.17.21 to 4.17.23 ([#835](https://github.com/flex-development/docast/issues/835))
- [[`3682508`](https://github.com/flex-development/docast/commit/36825088d9fc09c669336c2e747aabaf9d878e35)] **deps:** Bump mdast-util-to-hast from 13.2.0 to 13.2.1 ([#821](https://github.com/flex-development/docast/issues/821))
- [[`b6e7e75`](https://github.com/flex-development/docast/commit/b6e7e75ee5fa590c7e02d6fd7f971115d7ee7f01)] **deps:** Bump micromatch from 4.0.7 to 4.0.8 ([#607](https://github.com/flex-development/docast/issues/607))
- [[`517c5f5`](https://github.com/flex-development/docast/commit/517c5f50a1dc8b3a87dc8478e0681c77d41c9816)] **deps:** Bump rollup from 4.21.3 to 4.22.4 ([#640](https://github.com/flex-development/docast/issues/640))
- [[`cbc9d5e`](https://github.com/flex-development/docast/commit/cbc9d5e7b5016e3102ab39d7c08305a686f4403d)] **deps:** Bump validator from 13.11.0 to 13.15.20 ([#813](https://github.com/flex-development/docast/issues/813))
- [[`ec48178`](https://github.com/flex-development/docast/commit/ec48178a6be05b33decc0935560b144ec5f3cb88)] **deps:** Bump validator from 13.15.20 to 13.15.23 ([#822](https://github.com/flex-development/docast/issues/822))
- [[`3fc4c0f`](https://github.com/flex-development/docast/commit/3fc4c0fd729312059a4c1fb6ad28243cefebe7c2)] **deps:** Bump vite from 5.3.3 to 5.4.6 ([#633](https://github.com/flex-development/docast/issues/633))
- [[`b1860e0`](https://github.com/flex-development/docast/commit/b1860e01c632cdd258ab25284ee30bf06ed8101f)] **deps:** Bump vite from 6.0.11 to 6.2.4 ([#777](https://github.com/flex-development/docast/issues/777))
- [[`0ec20df`](https://github.com/flex-development/docast/commit/0ec20dfe173ee9e33fd2fd55d423b36824d2a3d9)] **deps:** bump vite from 6.0.7 to 6.0.11 ([#723](https://github.com/flex-development/docast/issues/723))
- [[`8931099`](https://github.com/flex-development/docast/commit/8931099b539188920829fe1cfaa52712308ac016)] **deps:** Bump vite from 6.2.4 to 6.3.4 ([#786](https://github.com/flex-development/docast/issues/786))
- [[`d5ec6c2`](https://github.com/flex-development/docast/commit/d5ec6c294c199089795b3290e4e15ffb7878a0da)] **deps:** Bump vite from 6.3.4 to 6.4.1 ([#810](https://github.com/flex-development/docast/issues/810))
- [[`dfe04b9`](https://github.com/flex-development/docast/commit/dfe04b9ea7862ce8b6c3cdd6f1a5f4de1b444013)] **pkg:** bundle type defintions

### :robot: Continuous Integration

- [[`0d6d4e8`](https://github.com/flex-development/docast/commit/0d6d4e8ef992008f3bb7713e3b25195ffd5aa961)] **deps:** bump actions/cache from 4.0.2 to 4.1.0 ([#655](https://github.com/flex-development/docast/issues/655))
- [[`b2c9a70`](https://github.com/flex-development/docast/commit/b2c9a706cb82d3e609a4b0070c5472f31e88cfd6)] **deps:** bump actions/cache from 4.1.0 to 4.1.1 ([#662](https://github.com/flex-development/docast/issues/662))
- [[`f0d626e`](https://github.com/flex-development/docast/commit/f0d626ed1d4323ae04aa78b8e8efedf77cbe3875)] **deps:** bump actions/cache from 4.1.1 to 4.1.2 ([#678](https://github.com/flex-development/docast/issues/678))
- [[`ce77103`](https://github.com/flex-development/docast/commit/ce77103fb9bfe8ddfb970c0a4f9cb36ed0040b64)] **deps:** Bump actions/cache from 4.1.2 to 4.2.1 ([#757](https://github.com/flex-development/docast/issues/757))
- [[`f34f06c`](https://github.com/flex-development/docast/commit/f34f06cdf052e05f8d47bf5a4df6d12c70c0e257)] **deps:** Bump actions/cache from 4.2.1 to 4.2.2 ([#764](https://github.com/flex-development/docast/issues/764))
- [[`88fee67`](https://github.com/flex-development/docast/commit/88fee67f7f8ff898fc0f3ba235f140a62821ed16)] **deps:** Bump actions/cache from 4.2.2 to 4.2.3 ([#770](https://github.com/flex-development/docast/issues/770))
- [[`644a9b3`](https://github.com/flex-development/docast/commit/644a9b338d2218c8458b0f7c7f167b59146d0859)] **deps:** Bump actions/cache from 4.2.3 to 4.2.4 ([#797](https://github.com/flex-development/docast/issues/797))
- [[`cc27093`](https://github.com/flex-development/docast/commit/cc270932f2d8557c599d78feb784b9eb559d2d39)] **deps:** Bump actions/cache from 4.2.4 to 4.3.0 ([#808](https://github.com/flex-development/docast/issues/808))
- [[`62e885b`](https://github.com/flex-development/docast/commit/62e885b26fe6b114c3a9c597892362e2e998d445)] **deps:** Bump actions/cache from 4.3.0 to 5.0.0 ([#828](https://github.com/flex-development/docast/issues/828))
- [[`a16cb48`](https://github.com/flex-development/docast/commit/a16cb4842b4e3393805424f2b6b45a53cad1050c)] **deps:** Bump actions/cache from 5.0.0 to 5.0.1 ([#829](https://github.com/flex-development/docast/issues/829))
- [[`8c829a5`](https://github.com/flex-development/docast/commit/8c829a5de6285eeecd8486ad9fbb05a3c15ac23c)] **deps:** bump actions/cache from 5.0.1 to 5.0.2 ([#834](https://github.com/flex-development/docast/issues/834))
- [[`845c9aa`](https://github.com/flex-development/docast/commit/845c9aa5992461df26feb4d8c887a05dc455c32b)] **deps:** bump actions/cache from 5.0.2 to 5.0.3 ([#838](https://github.com/flex-development/docast/issues/838))
- [[`16ee0c2`](https://github.com/flex-development/docast/commit/16ee0c23344b33a241217a9f938ef960363cdd8c)] **deps:** Bump actions/checkout from 4.1.7 to 4.2.0 ([#644](https://github.com/flex-development/docast/issues/644))
- [[`ce40c9d`](https://github.com/flex-development/docast/commit/ce40c9d43e04cc90a4b46b20376130b4a2ca789a)] **deps:** bump actions/checkout from 4.2.0 to 4.2.1 ([#658](https://github.com/flex-development/docast/issues/658))
- [[`a4312c4`](https://github.com/flex-development/docast/commit/a4312c4e4a3215f93f30931d698d9fd7e6b3bd11)] **deps:** bump actions/checkout from 4.2.1 to 4.2.2 ([#679](https://github.com/flex-development/docast/issues/679))
- [[`812f908`](https://github.com/flex-development/docast/commit/812f908019549b0cbb8d2c2a25df06ee886b3c0c)] **deps:** Bump actions/checkout from 4.2.2 to 5.0.0 ([#800](https://github.com/flex-development/docast/issues/800))
- [[`555b18b`](https://github.com/flex-development/docast/commit/555b18b03bcedaeb5da9f610fb007c94a724a84a)] **deps:** Bump actions/checkout from 5.0.0 to 5.0.1 ([#818](https://github.com/flex-development/docast/issues/818))
- [[`146d0d7`](https://github.com/flex-development/docast/commit/146d0d710ceccebc67877c44cd8030b4a6525248)] **deps:** Bump actions/checkout from 5.0.1 to 6.0.0 ([#819](https://github.com/flex-development/docast/issues/819))
- [[`a1e1f1a`](https://github.com/flex-development/docast/commit/a1e1f1a3eb28ba88fb387bdd4ea64228112d731d)] **deps:** Bump actions/checkout from 6.0.0 to 6.0.1 ([#823](https://github.com/flex-development/docast/issues/823))
- [[`4b5569d`](https://github.com/flex-development/docast/commit/4b5569d33e6963c67f4d83b9a3f39972d71d56bb)] **deps:** bump actions/checkout from 6.0.1 to 6.0.2 ([#836](https://github.com/flex-development/docast/issues/836))
- [[`663d9a8`](https://github.com/flex-development/docast/commit/663d9a87eed1238f3d6f233ef9b708728b2604ec)] **deps:** Bump actions/create-github-app-token from 1.10.3 to 1.10.4 ([#617](https://github.com/flex-development/docast/issues/617))
- [[`8d0cedb`](https://github.com/flex-development/docast/commit/8d0cedbf173543fa933faf86b459b30c53beb345)] **deps:** Bump actions/create-github-app-token from 1.10.4 to 1.11.0 ([#625](https://github.com/flex-development/docast/issues/625))
- [[`b956811`](https://github.com/flex-development/docast/commit/b9568116f5cc0eef59c9026169a0b6ca7c72f409)] **deps:** bump actions/create-github-app-token from 1.11.0 to 1.11.1 ([#715](https://github.com/flex-development/docast/issues/715))
- [[`0ff5841`](https://github.com/flex-development/docast/commit/0ff5841d1b618d8db98267b69e06b9599db6c261)] **deps:** Bump actions/create-github-app-token from 1.11.1 to 1.11.2 ([#738](https://github.com/flex-development/docast/issues/738))
- [[`8708167`](https://github.com/flex-development/docast/commit/8708167c218d8563ce161fdce5b33a31b019944b)] **deps:** Bump actions/create-github-app-token from 1.11.2 to 1.11.3 ([#743](https://github.com/flex-development/docast/issues/743))
- [[`3f57fc3`](https://github.com/flex-development/docast/commit/3f57fc3c76d394b461c341a2727f7ddf4ea41853)] **deps:** Bump actions/create-github-app-token from 1.11.3 to 1.11.5 ([#754](https://github.com/flex-development/docast/issues/754))
- [[`6ecd291`](https://github.com/flex-development/docast/commit/6ecd291e638d233a44350b06ee74955fe61cb7ff)] **deps:** Bump actions/create-github-app-token from 1.11.5 to 1.11.6 ([#765](https://github.com/flex-development/docast/issues/765))
- [[`3ebad81`](https://github.com/flex-development/docast/commit/3ebad813c8e280fe5b960b81ef6a71cc6e23af5c)] **deps:** Bump actions/create-github-app-token from 1.11.6 to 1.11.7 ([#771](https://github.com/flex-development/docast/issues/771))
- [[`842bd4e`](https://github.com/flex-development/docast/commit/842bd4e9c72878f83ba94099e782cd3f9b558603)] **deps:** Bump actions/create-github-app-token from 1.11.7 to 1.12.0 ([#775](https://github.com/flex-development/docast/issues/775))
- [[`d5e9b2a`](https://github.com/flex-development/docast/commit/d5e9b2adebfa4927bda1321f9ebc8536a582fe6c)] **deps:** Bump actions/create-github-app-token from 1.12.0 to 2.0.2 ([#779](https://github.com/flex-development/docast/issues/779))
- [[`4556945`](https://github.com/flex-development/docast/commit/455694596da4ab167bdd6b327119e6872fe59bc4)] **deps:** Bump actions/create-github-app-token from 2.0.2 to 2.0.3 ([#787](https://github.com/flex-development/docast/issues/787))
- [[`33434c4`](https://github.com/flex-development/docast/commit/33434c432f61c30c11b124ff4070b53851a5387e)] **deps:** Bump actions/create-github-app-token from 2.0.3 to 2.0.6 ([#788](https://github.com/flex-development/docast/issues/788))
- [[`cd933da`](https://github.com/flex-development/docast/commit/cd933da7352883cfddcd986ae06c7c113d9ed6b9)] **deps:** Bump actions/create-github-app-token from 2.0.6 to 2.1.1 ([#799](https://github.com/flex-development/docast/issues/799))
- [[`a920893`](https://github.com/flex-development/docast/commit/a9208931622ad1f3b09161e45dfcbc0639e029da)] **deps:** Bump actions/create-github-app-token from 2.1.1 to 2.1.4 ([#807](https://github.com/flex-development/docast/issues/807))
- [[`4a696af`](https://github.com/flex-development/docast/commit/4a696afa5482797a4056ede7a1868e9e3b79d9b0)] **deps:** Bump actions/create-github-app-token from 2.1.4 to 2.2.0 ([#820](https://github.com/flex-development/docast/issues/820))
- [[`4d8d38b`](https://github.com/flex-development/docast/commit/4d8d38b1571ad0edf21db0a7d756467342c57e33)] **deps:** Bump actions/create-github-app-token from 2.2.0 to 2.2.1 ([#825](https://github.com/flex-development/docast/issues/825))
- [[`bcf5a6c`](https://github.com/flex-development/docast/commit/bcf5a6c564574ea9e8130c18a9c1a9f1943a502d)] **deps:** Bump actions/github-script from 7.0.1 to 8.0.0 ([#803](https://github.com/flex-development/docast/issues/803))
- [[`471845d`](https://github.com/flex-development/docast/commit/471845dc5ca94c7fe77fb65fe86d7618c73414be)] **deps:** Bump actions/setup-node from 4.0.3 to 4.0.4 ([#637](https://github.com/flex-development/docast/issues/637))
- [[`3bdd226`](https://github.com/flex-development/docast/commit/3bdd22680e2c8cb4c084e119f1cf4346bd02137f)] **deps:** bump actions/setup-node from 4.0.4 to 4.1.0 ([#680](https://github.com/flex-development/docast/issues/680))
- [[`b3014a1`](https://github.com/flex-development/docast/commit/b3014a1d54470e6adcb84c5516e36b0e46fac9b9)] **deps:** bump actions/setup-node from 4.1.0 to 4.2.0 ([#728](https://github.com/flex-development/docast/issues/728))
- [[`55c984f`](https://github.com/flex-development/docast/commit/55c984fdb24b15d1f399ea50ae6de51773a08a49)] **deps:** Bump actions/setup-node from 4.2.0 to 4.3.0 ([#768](https://github.com/flex-development/docast/issues/768))
- [[`47518bf`](https://github.com/flex-development/docast/commit/47518bfd6d0e243e17726f31775ce216f85fddbf)] **deps:** Bump actions/setup-node from 4.3.0 to 4.4.0 ([#783](https://github.com/flex-development/docast/issues/783))
- [[`e4e5e57`](https://github.com/flex-development/docast/commit/e4e5e57a5974a510144c1704d2adfb75a85a205e)] **deps:** Bump actions/setup-node from 4.4.0 to 5.0.0 ([#802](https://github.com/flex-development/docast/issues/802))
- [[`c5d741b`](https://github.com/flex-development/docast/commit/c5d741bd3fb740b20e12e836779c5dde698e97ef)] **deps:** Bump actions/setup-node from 5.0.0 to 6.0.0 ([#809](https://github.com/flex-development/docast/issues/809))
- [[`13f69ce`](https://github.com/flex-development/docast/commit/13f69cee0bf837d4ad6f3b8fc8895e92549923d7)] **deps:** Bump actions/setup-node from 6.0.0 to 6.1.0 ([#824](https://github.com/flex-development/docast/issues/824))
- [[`6a84380`](https://github.com/flex-development/docast/commit/6a843803e2338bb81e2e6f4e24f03395ab8bc5c1)] **deps:** Bump actions/setup-node from 6.1.0 to 6.2.0 ([#833](https://github.com/flex-development/docast/issues/833))
- [[`6a1cc1b`](https://github.com/flex-development/docast/commit/6a1cc1b72c41cdd44a3dfde3b659a661f9fb7de8)] **deps:** Bump actions/upload-artifact from 4.3.4 to 4.3.5 ([#583](https://github.com/flex-development/docast/issues/583))
- [[`c00a5db`](https://github.com/flex-development/docast/commit/c00a5dbb5cd66f1d7b6e0a67a4822122cc8e4e7a)] **deps:** Bump actions/upload-artifact from 4.3.5 to 4.3.6 ([#587](https://github.com/flex-development/docast/issues/587))
- [[`0f216dd`](https://github.com/flex-development/docast/commit/0f216dd41fe50f8e63bd41433cdbff69ac1f4bae)] **deps:** Bump actions/upload-artifact from 4.3.6 to 4.4.0 ([#612](https://github.com/flex-development/docast/issues/612))
- [[`12a37a3`](https://github.com/flex-development/docast/commit/12a37a38c06a7af94fa363508afbb2b4a037f8c1)] **deps:** bump actions/upload-artifact from 4.4.0 to 4.4.1 ([#657](https://github.com/flex-development/docast/issues/657))
- [[`d9be65a`](https://github.com/flex-development/docast/commit/d9be65a80f2d00e7ecac7510d9e77deee7580a83)] **deps:** bump actions/upload-artifact from 4.4.1 to 4.4.2 ([#661](https://github.com/flex-development/docast/issues/661))
- [[`34a4a6e`](https://github.com/flex-development/docast/commit/34a4a6eebcef6361506dbc24110d01874fcb3a48)] **deps:** bump actions/upload-artifact from 4.4.2 to 4.4.3 ([#663](https://github.com/flex-development/docast/issues/663))
- [[`e724ecc`](https://github.com/flex-development/docast/commit/e724ecc5d43264f64871478dd843428ec9d270bf)] **deps:** bump actions/upload-artifact from 4.4.3 to 4.6.0 ([#716](https://github.com/flex-development/docast/issues/716))
- [[`d8fc779`](https://github.com/flex-development/docast/commit/d8fc7796d0b732a9e21ab1f38322379a4ff6a179)] **deps:** Bump actions/upload-artifact from 4.6.0 to 4.6.1 ([#762](https://github.com/flex-development/docast/issues/762))
- [[`a26bbf3`](https://github.com/flex-development/docast/commit/a26bbf334a40d3778dc2e4e7a6d66c8af70b5d65)] **deps:** Bump actions/upload-artifact from 4.6.1 to 4.6.2 ([#769](https://github.com/flex-development/docast/issues/769))
- [[`6a5717d`](https://github.com/flex-development/docast/commit/6a5717dbe49ea6b86c3d84d0b3c43c04d5cc3da1)] **deps:** Bump actions/upload-artifact from 4.6.2 to 5.0.0 ([#811](https://github.com/flex-development/docast/issues/811))
- [[`0616fa9`](https://github.com/flex-development/docast/commit/0616fa94baa2744e163e9f39942b329036da82fc)] **deps:** Bump actions/upload-artifact from 5.0.0 to 6.0.0 ([#830](https://github.com/flex-development/docast/issues/830))
- [[`2e880b2`](https://github.com/flex-development/docast/commit/2e880b25070d2a8cf9b27d110472134c30efaab7)] **deps:** bump crazy-max/ghaction-import-gpg from 6.1.0 to 6.2.0 ([#682](https://github.com/flex-development/docast/issues/682))
- [[`7b72d64`](https://github.com/flex-development/docast/commit/7b72d64312681c71227f9ba9c914f1f9921ee6af)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.2.0 to 6.3.0 ([#776](https://github.com/flex-development/docast/issues/776))
- [[`74cacaa`](https://github.com/flex-development/docast/commit/74cacaa44f953a0e9f4b5d59ddbc43af3ee17855)] **deps:** Bump dessant/lock-threads from 5.0.1 to 6.0.0 ([#831](https://github.com/flex-development/docast/issues/831))
- [[`512ea7d`](https://github.com/flex-development/docast/commit/512ea7d17d3a39425522d2b0180a4db23b7b22b1)] **deps:** bump GitGuardian/ggshield-action from 1.34.0 to 1.35.0 ([#717](https://github.com/flex-development/docast/issues/717))
- [[`7d45ee4`](https://github.com/flex-development/docast/commit/7d45ee468bb3432d92524f30c499ead4a52184a3)] **deps:** Bump GitGuardian/ggshield-action from 1.35.0 to 1.36.0 ([#733](https://github.com/flex-development/docast/issues/733))
- [[`edd385b`](https://github.com/flex-development/docast/commit/edd385b523a4e4a970c21c573954e46b85b388d0)] **deps:** Bump GitGuardian/ggshield-action from 1.36.0 to 1.37.0 ([#766](https://github.com/flex-development/docast/issues/766))
- [[`ed5b066`](https://github.com/flex-development/docast/commit/ed5b0668870549fc6529c4d1ccd167b608f959dc)] **deps:** Bump GitGuardian/ggshield-action from 1.37.0 to 1.38.0 ([#774](https://github.com/flex-development/docast/issues/774))
- [[`94977d9`](https://github.com/flex-development/docast/commit/94977d9ce99a741f3d18e232d888a7d2cf808095)] **deps:** Bump GitGuardian/ggshield-action from 1.38.0 to 1.39.0 ([#785](https://github.com/flex-development/docast/issues/785))
- [[`af165d5`](https://github.com/flex-development/docast/commit/af165d5f592269045b7d231465a040cc538f4b5b)] **deps:** Bump GitGuardian/ggshield-action from 1.39.0 to 1.40.0 ([#790](https://github.com/flex-development/docast/issues/790))
- [[`388166b`](https://github.com/flex-development/docast/commit/388166bc0b625bb759f0a358d661a2470d9810e7)] **deps:** Bump GitGuardian/ggshield-action from 1.40.0 to 1.41.0 ([#792](https://github.com/flex-development/docast/issues/792))
- [[`b32cf2f`](https://github.com/flex-development/docast/commit/b32cf2f528d86b51faf565f956e518d87d6a2cb2)] **deps:** Bump GitGuardian/ggshield-action from 1.41.0 to 1.42.0 ([#796](https://github.com/flex-development/docast/issues/796))
- [[`8fa60fb`](https://github.com/flex-development/docast/commit/8fa60fb5e708a6be8fdd41b76ca2f666a1b6b5d8)] **deps:** Bump GitGuardian/ggshield-action from 1.42.0 to 1.43.0 ([#801](https://github.com/flex-development/docast/issues/801))
- [[`bb49379`](https://github.com/flex-development/docast/commit/bb49379fc13c11425c1b0ee04a9c78de91a67529)] **deps:** Bump GitGuardian/ggshield-action from 1.43.0 to 1.44.0 ([#814](https://github.com/flex-development/docast/issues/814))
- [[`ad8133f`](https://github.com/flex-development/docast/commit/ad8133f3c9d9820bba9c238e1314e72be4347e16)] **deps:** Bump GitGuardian/ggshield-action from 1.44.0 to 1.45.0 ([#817](https://github.com/flex-development/docast/issues/817))
- [[`a0a83bc`](https://github.com/flex-development/docast/commit/a0a83bc9d83a9916938a91effd512f049281d1b0)] **deps:** Bump GitGuardian/ggshield-action from 1.45.0 to 1.46.0 ([#832](https://github.com/flex-development/docast/issues/832))
- [[`4cd2988`](https://github.com/flex-development/docast/commit/4cd298853362f1171975a7abd5a59b170cb70493)] **deps:** bump GitGuardian/ggshield-action from 1.46.0 to 1.47.0 ([#837](https://github.com/flex-development/docast/issues/837))
- [[`ed722b3`](https://github.com/flex-development/docast/commit/ed722b3272562f773352984a9ff73a4304c7aaa9)] **deps:** bump jchen1/wait-for-green from 1.0.8 to 2.0.0 ([#681](https://github.com/flex-development/docast/issues/681))
- [[`7af8611`](https://github.com/flex-development/docast/commit/7af8611ce6fb15ba88544d48f91572ad034011fb)] **deps:** Bump kaisugi/action-regex-match from 1.0.1 to 1.0.2 ([#826](https://github.com/flex-development/docast/issues/826))
- [[`c6513a3`](https://github.com/flex-development/docast/commit/c6513a3db91f9e7abcc9f9520aff472b28926308)] **deps:** Bump octokit/graphql-action from 2.3.2 to 3.0.0 ([#815](https://github.com/flex-development/docast/issues/815))
- [[`2371155`](https://github.com/flex-development/docast/commit/23711559be6cf8c4e8139496e2e76037bce2bb6d)] **deps:** Bump octokit/graphql-action from 3.0.0 to 3.0.2 ([#827](https://github.com/flex-development/docast/issues/827))
- [[`a6271e0`](https://github.com/flex-development/docast/commit/a6271e05bd68837088860e56e3aea1a88e160646)] **deps:** Bump streetsidesoftware/cspell-action from 8.1.2 to 8.2.0 ([#840](https://github.com/flex-development/docast/issues/840))

### :house_with_garden: Housekeeping

- [[`b707dff`](https://github.com/flex-development/docast/commit/b707dff135247944e9905de84b1b5c4a0197f7ab)] `.mts` migration

## [1.0.0-alpha.18](https://github.com/flex-development/docast/compare/1.0.0-alpha.17...1.0.0-alpha.18) (2024-07-13)

### ⚠ BREAKING CHANGES

- type metadata
- **interfaces:** `CodeSegment`

### :package: Build

- [[`681c0e6`](https://github.com/flex-development/docast/commit/681c0e6bbfcf8f2fd08e24259c540679cd0e4a32)] **deps-dev:** Bump cspell from 8.7.0 to 8.8.0 ([#452](https://github.com/flex-development/docast/issues/452))
- [[`6134875`](https://github.com/flex-development/docast/commit/6134875b83f5a53f02e7303f86a81fcb817abeb7)] **deps-dev:** Bump cspell from 8.8.0 to 8.8.1 ([#459](https://github.com/flex-development/docast/issues/459))
- [[`59fc655`](https://github.com/flex-development/docast/commit/59fc65571be013e9843778e8cc54bfa057c04526)] **deps-dev:** Bump cspell from 8.8.1 to 8.8.2 ([#469](https://github.com/flex-development/docast/issues/469))
- [[`65f3bad`](https://github.com/flex-development/docast/commit/65f3bad9651b22bffabd82dddf5e0db50776fff1)] **deps-dev:** Bump cspell from 8.8.2 to 8.8.3 ([#471](https://github.com/flex-development/docast/issues/471))
- [[`d5eac74`](https://github.com/flex-development/docast/commit/d5eac749347edfd91e5d079f9d5b047e53fb50c5)] **deps-dev:** Bump cspell from 8.8.3 to 8.8.4 ([#487](https://github.com/flex-development/docast/issues/487))
- [[`cfaea84`](https://github.com/flex-development/docast/commit/cfaea846c341d250ca0e77bd0dc53e08fb8de274)] **deps-dev:** Bump cspell from 8.8.4 to 8.9.0 ([#508](https://github.com/flex-development/docast/issues/508))
- [[`b568d46`](https://github.com/flex-development/docast/commit/b568d4672329f9eb1cf122e21a1660affffce958)] **deps-dev:** Bump cspell from 8.9.0 to 8.9.1 ([#510](https://github.com/flex-development/docast/issues/510))
- [[`0041837`](https://github.com/flex-development/docast/commit/0041837163b74d210b312063b6f8d2d31e0cf2cd)] **deps-dev:** bump cspell from 8.9.1 to 8.10.4
- [[`1991e34`](https://github.com/flex-development/docast/commit/1991e341902e89b98b4fc42ee5428df720f01489)] **deps-dev:** Bump debug from 4.3.4 to 4.3.5 ([#482](https://github.com/flex-development/docast/issues/482))
- [[`6ee82cb`](https://github.com/flex-development/docast/commit/6ee82cbd7ee4de641ca4425f1fdcd61074d51d30)] **deps-dev:** Bump dprint from 0.45.1 to 0.46.1 ([#475](https://github.com/flex-development/docast/issues/475))
- [[`e72c97d`](https://github.com/flex-development/docast/commit/e72c97dec391e35f6629073a58ebe195ab6b272b)] **deps-dev:** Bump dprint from 0.46.1 to 0.46.2 ([#492](https://github.com/flex-development/docast/issues/492))
- [[`8d2e16d`](https://github.com/flex-development/docast/commit/8d2e16d27c0387a5b6f4a1a56e9ac950e3d29c67)] **deps-dev:** Bump dprint from 0.46.2 to 0.46.3 ([#507](https://github.com/flex-development/docast/issues/507))
- [[`d18f0cc`](https://github.com/flex-development/docast/commit/d18f0cc464091b70e895e6d870863aae0e171b00)] **deps-dev:** Bump dprint from 0.46.3 to 0.47.0 ([#520](https://github.com/flex-development/docast/issues/520))
- [[`749d48a`](https://github.com/flex-development/docast/commit/749d48af8227151268a29baf17c86a4ec938e789)] **deps-dev:** bump dprint from 0.47.0 to 0.47.2
- [[`3f47029`](https://github.com/flex-development/docast/commit/3f470294286e15790d830abb3f1b4dad2bcabff6)] **deps-dev:** Bump esbuild from 0.20.2 to 0.21.0 ([#454](https://github.com/flex-development/docast/issues/454))
- [[`da71c9d`](https://github.com/flex-development/docast/commit/da71c9dd27db66250fe1aa9334f28ed43630fa24)] **deps-dev:** Bump esbuild from 0.21.0 to 0.21.1 ([#456](https://github.com/flex-development/docast/issues/456))
- [[`e24932f`](https://github.com/flex-development/docast/commit/e24932f558621cb4af985f5ecb6fbfd0708c6bd7)] **deps-dev:** Bump esbuild from 0.21.1 to 0.21.2 ([#460](https://github.com/flex-development/docast/issues/460))
- [[`be29c4c`](https://github.com/flex-development/docast/commit/be29c4c24487749d98d3051020d030e2ce93c972)] **deps-dev:** Bump esbuild from 0.21.2 to 0.21.3 ([#463](https://github.com/flex-development/docast/issues/463))
- [[`124f5bc`](https://github.com/flex-development/docast/commit/124f5bc891124b41065c570bb7dabac121242f88)] **deps-dev:** Bump esbuild from 0.21.3 to 0.21.4 ([#478](https://github.com/flex-development/docast/issues/478))
- [[`c9ab958`](https://github.com/flex-development/docast/commit/c9ab95863c80ee1b95f0a03f3b2270204e777b6a)] **deps-dev:** Bump esbuild from 0.21.4 to 0.21.5 ([#493](https://github.com/flex-development/docast/issues/493))
- [[`68462a5`](https://github.com/flex-development/docast/commit/68462a5b4c9a5c8600954b13e6943583111ae6ce)] **deps-dev:** Bump esbuild from 0.21.5 to 0.22.0 ([#518](https://github.com/flex-development/docast/issues/518))
- [[`1e5c67a`](https://github.com/flex-development/docast/commit/1e5c67a9f535d203ef065e47b4258630d3783e46)] **deps-dev:** Bump esbuild from 0.22.0 to 0.23.0 ([#523](https://github.com/flex-development/docast/issues/523))
- [[`773e93e`](https://github.com/flex-development/docast/commit/773e93eb608f6f08d05bd8fcea78836cd945cd24)] **deps-dev:** Bump eslint-plugin-chai-expect from 3.0.0 to 3.1.0 ([#500](https://github.com/flex-development/docast/issues/500))
- [[`4f5185f`](https://github.com/flex-development/docast/commit/4f5185f86d5bb9eb717fea2e9c8e54b83a1cc39b)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.12 to 48.3.0 ([#511](https://github.com/flex-development/docast/issues/511))
- [[`3f67acf`](https://github.com/flex-development/docast/commit/3f67acfc13c63f247c7597f065e171ac5eac88fb)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.3 to 48.2.4 ([#457](https://github.com/flex-development/docast/issues/457))
- [[`a469b2e`](https://github.com/flex-development/docast/commit/a469b2e87d00f6f4c3daf0c55a804fa28c508a37)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.4 to 48.2.5 ([#462](https://github.com/flex-development/docast/issues/462))
- [[`e010996`](https://github.com/flex-development/docast/commit/e010996d2245c1b4d7ab65953a0cc95df1a40739)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.5 to 48.2.6 ([#470](https://github.com/flex-development/docast/issues/470))
- [[`bab0fdd`](https://github.com/flex-development/docast/commit/bab0fddf9cb51e0830b26997b844c951d08128b2)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.6 to 48.2.7 ([#481](https://github.com/flex-development/docast/issues/481))
- [[`3001dc1`](https://github.com/flex-development/docast/commit/3001dc17bec83049479426b9c863114058eeb160)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.7 to 48.2.8 ([#489](https://github.com/flex-development/docast/issues/489))
- [[`1f7d7bc`](https://github.com/flex-development/docast/commit/1f7d7bc9a81fe0513cf47eb6abd01f4241b12b78)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.8 to 48.2.9 ([#490](https://github.com/flex-development/docast/issues/490))
- [[`139125c`](https://github.com/flex-development/docast/commit/139125c6fc45f64bccc01427ee90e5516ffeef31)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.9 to 48.2.12 ([#499](https://github.com/flex-development/docast/issues/499))
- [[`acb4fa8`](https://github.com/flex-development/docast/commit/acb4fa8397f8b66a6adedaf5cb8383ff2c7cc545)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.3.0 to 48.4.0 ([#513](https://github.com/flex-development/docast/issues/513))
- [[`42e1d6b`](https://github.com/flex-development/docast/commit/42e1d6b57b96205eb2246fd1531c24641de49d43)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.4.0 to 48.5.0 ([#516](https://github.com/flex-development/docast/issues/516))
- [[`dfc4564`](https://github.com/flex-development/docast/commit/dfc45648941f4bebaf8f2a34c868d9b79adc3181)] **deps-dev:** bump eslint-plugin-jsdoc from 48.5.0 to 48.7.0
- [[`68f4224`](https://github.com/flex-development/docast/commit/68f4224f7278ab0032eed545fd5d7543f1e8f524)] **deps-dev:** Bump eslint-plugin-jsonc from 2.15.1 to 2.16.0 ([#474](https://github.com/flex-development/docast/issues/474))
- [[`8aaaced`](https://github.com/flex-development/docast/commit/8aaacedce6a3304f6cb548e7dfd57b06d94835f1)] **deps-dev:** Bump eslint-plugin-markdown from 4.0.1 to 5.0.0 ([#447](https://github.com/flex-development/docast/issues/447))
- [[`1d46e14`](https://github.com/flex-development/docast/commit/1d46e14bec48849b3b2ad59d38fd30868d4395b8)] **deps-dev:** Bump eslint-plugin-markdownlint from 0.5.0 to 0.6.0 ([#453](https://github.com/flex-development/docast/issues/453))
- [[`357146b`](https://github.com/flex-development/docast/commit/357146bee263fc1041c14a86a30781f6efda07a3)] **deps-dev:** Bump eslint-plugin-promise from 6.1.1 to 6.2.0 ([#477](https://github.com/flex-development/docast/issues/477))
- [[`527f910`](https://github.com/flex-development/docast/commit/527f9109d8dbbed29c0cf04f944c05afe9727b09)] **deps-dev:** Bump eslint-plugin-promise from 6.2.0 to 6.4.0 ([#522](https://github.com/flex-development/docast/issues/522))
- [[`85473ae`](https://github.com/flex-development/docast/commit/85473ae9dd09fbf4fb108ac2e2e33171ac3a78c9)] **deps-dev:** Bump eslint-plugin-unicorn from 52.0.0 to 53.0.0 ([#458](https://github.com/flex-development/docast/issues/458))
- [[`c8aeb14`](https://github.com/flex-development/docast/commit/c8aeb14d079e5965fee3b3ed463db3ece811cf40)] **deps-dev:** Bump eslint-plugin-unicorn from 53.0.0 to 54.0.0 ([#504](https://github.com/flex-development/docast/issues/504))
- [[`dd5ea26`](https://github.com/flex-development/docast/commit/dd5ea26c6eec0f7c4ced755b896e1cc1f6cd76a7)] **deps-dev:** Bump lint-staged from 15.2.2 to 15.2.4 ([#468](https://github.com/flex-development/docast/issues/468))
- [[`61b5590`](https://github.com/flex-development/docast/commit/61b5590742fd133effc4aad20f7feb6e8f71b271)] **deps-dev:** Bump lint-staged from 15.2.4 to 15.2.5 ([#473](https://github.com/flex-development/docast/issues/473))
- [[`73ba9db`](https://github.com/flex-development/docast/commit/73ba9db2f66c5fd8b77b632fff69c2620ee870e5)] **deps-dev:** Bump lint-staged from 15.2.5 to 15.2.6 ([#496](https://github.com/flex-development/docast/issues/496))
- [[`9861daa`](https://github.com/flex-development/docast/commit/9861daa7a3a08b8865191f0d86ea22db390a188e)] **deps-dev:** Bump lint-staged from 15.2.6 to 15.2.7 ([#497](https://github.com/flex-development/docast/issues/497))
- [[`58ef34a`](https://github.com/flex-development/docast/commit/58ef34a1f6b5aeb3947c0f748491803d44976aaa)] **deps-dev:** Bump prettier from 3.2.5 to 3.3.0 ([#484](https://github.com/flex-development/docast/issues/484))
- [[`cb09aef`](https://github.com/flex-development/docast/commit/cb09aefc76550aa7d68a2af0118ef6b79966be70)] **deps-dev:** Bump prettier from 3.3.0 to 3.3.1 ([#488](https://github.com/flex-development/docast/issues/488))
- [[`a325c1a`](https://github.com/flex-development/docast/commit/a325c1a5989c51660cce4056d9b021afe00f8fd0)] **deps-dev:** Bump prettier from 3.3.1 to 3.3.2 ([#495](https://github.com/flex-development/docast/issues/495))
- [[`dd9a5fd`](https://github.com/flex-development/docast/commit/dd9a5fdb6f22fefcfe159a177caa07eeb19a59ff)] **deps-dev:** bump the eslint group with 2 updates
- [[`cff621e`](https://github.com/flex-development/docast/commit/cff621e97cf1fb7391150491a4f6a271500fd4e9)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#444](https://github.com/flex-development/docast/issues/444))
- [[`dab429c`](https://github.com/flex-development/docast/commit/dab429cc25311eff0ecd1b471b471c2f2b0a8c38)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#461](https://github.com/flex-development/docast/issues/461))
- [[`86608ec`](https://github.com/flex-development/docast/commit/86608ec5b29d993a4253d6fa01a65f642cde9a02)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#466](https://github.com/flex-development/docast/issues/466))
- [[`7956286`](https://github.com/flex-development/docast/commit/79562867f5fbe5681cbee21028242bc7cf5c92c1)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#476](https://github.com/flex-development/docast/issues/476))
- [[`feb4a60`](https://github.com/flex-development/docast/commit/feb4a6051142554efb02dae432b9d8a292f3577c)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#486](https://github.com/flex-development/docast/issues/486))
- [[`90638bf`](https://github.com/flex-development/docast/commit/90638bfdaf3e791265a0a2f3f5da2d817fc5bd46)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#494](https://github.com/flex-development/docast/issues/494))
- [[`8631eca`](https://github.com/flex-development/docast/commit/8631eca3f133c946a12eae2116ce44b5565beb84)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#506](https://github.com/flex-development/docast/issues/506))
- [[`cc6ab8f`](https://github.com/flex-development/docast/commit/cc6ab8ffd5f70cac25e5b8e2d14721a61d907f1f)] **deps-dev:** bump the typescript-eslint group with 3 updates
- [[`68fa183`](https://github.com/flex-development/docast/commit/68fa18369de9c2e9d5958c1c70281524827b60ee)] **deps-dev:** bump typescript from 5.4.5 to 5.5.3
- [[`14b1653`](https://github.com/flex-development/docast/commit/14b165337e0c095c8263972101ef46734a9114ec)] **deps-dev:** Bump vite from 5.2.10 to 5.2.11 ([#448](https://github.com/flex-development/docast/issues/448))
- [[`d103271`](https://github.com/flex-development/docast/commit/d1032710e580bebcff5cd8483d96e6c1b74c61b5)] **deps-dev:** Bump vite from 5.2.11 to 5.2.12 ([#480](https://github.com/flex-development/docast/issues/480))
- [[`06c56ea`](https://github.com/flex-development/docast/commit/06c56ea5f28ebc4904f1b5ca65460298792f80f6)] **deps-dev:** Bump vite from 5.2.12 to 5.2.13 ([#491](https://github.com/flex-development/docast/issues/491))
- [[`8a86b76`](https://github.com/flex-development/docast/commit/8a86b76f43943428b11aa037e4401094b1fa1717)] **deps-dev:** Bump vite from 5.2.13 to 5.3.0 ([#501](https://github.com/flex-development/docast/issues/501))
- [[`1e3a6a4`](https://github.com/flex-development/docast/commit/1e3a6a4e9b61bde952ad46e147df289a885c5fb8)] **deps-dev:** Bump vite from 5.3.0 to 5.3.1 ([#505](https://github.com/flex-development/docast/issues/505))
- [[`e9dc0f5`](https://github.com/flex-development/docast/commit/e9dc0f569203f3b17faa0b4d5663b3d1435a1172)] **deps-dev:** Bump vite from 5.3.1 to 5.3.2 ([#517](https://github.com/flex-development/docast/issues/517))
- [[`9c6bdfd`](https://github.com/flex-development/docast/commit/9c6bdfdea388172e6be4781c9de4be254dc6a00c)] **deps-dev:** Bump vite from 5.3.2 to 5.3.3 ([#527](https://github.com/flex-development/docast/issues/527))
- [[`7362905`](https://github.com/flex-development/docast/commit/73629057ad28a32001a5b17268fec73d084ca09c)] **deps-dev:** Bump vitest from 1.5.0 to 1.5.1 in the vitest group ([#442](https://github.com/flex-development/docast/issues/442))
- [[`7ea5077`](https://github.com/flex-development/docast/commit/7ea50779796928e5b92eb106613002b6c89a1ef6)] **deps-dev:** Bump vitest from 1.5.1 to 1.5.2 in the vitest group ([#443](https://github.com/flex-development/docast/issues/443))
- [[`b7669dd`](https://github.com/flex-development/docast/commit/b7669ddd41e166ca42dc611005662ef28ebf77c9)] **deps-dev:** Bump vitest from 1.5.2 to 1.5.3 in the vitest group ([#445](https://github.com/flex-development/docast/issues/445))
- [[`8c55499`](https://github.com/flex-development/docast/commit/8c554999f2d273d53fdc8686ebcd4b7ab7520eb3)] **deps-dev:** Bump vitest from 1.5.3 to 1.6.0 in the vitest group ([#451](https://github.com/flex-development/docast/issues/451))
- [[`ab1f867`](https://github.com/flex-development/docast/commit/ab1f867641a6504a9e7b67ea18d625fbfea55190)] **deps-dev:** bump vitest from 1.6.0 to 2.0.0-beta.12
- [[`1143a1d`](https://github.com/flex-development/docast/commit/1143a1d276163992d595be5263bb408ad6b1a8f0)] **deps-dev:** bump vitest from 2.0.0-beta.12 to 2.0.2
- [[`1c9b06d`](https://github.com/flex-development/docast/commit/1c9b06d9a8e21c4a2eda5294d23f260a89603463)] **deps-dev:** Bump yaml-eslint-parser from 1.2.2 to 1.2.3 ([#472](https://github.com/flex-development/docast/issues/472))
- [[`9a4b4bf`](https://github.com/flex-development/docast/commit/9a4b4bfcfdb25a42b3bccaca8431dd94638704c4)] **deps:** Bump @flex-development/unist-util-types from 1.3.1 to 1.4.0 in the flex-development group ([#450](https://github.com/flex-development/docast/issues/450))
- [[`c8e31d7`](https://github.com/flex-development/docast/commit/c8e31d798baf315542a78dc6cffa980488eebb23)] **deps:** Bump @flex-development/unist-util-types from 1.4.0 to 1.6.0 in the flex-development group ([#479](https://github.com/flex-development/docast/issues/479))
- [[`610052d`](https://github.com/flex-development/docast/commit/610052df2e77d6d28caea574d3ef03252c043662)] **deps:** Bump @flex-development/unist-util-types from 1.6.0 to 1.6.1 in the flex-development group ([#503](https://github.com/flex-development/docast/issues/503))
- [[`99fce84`](https://github.com/flex-development/docast/commit/99fce84a47c0ae2d63dfa9cc0687b8a93797077f)] **deps:** bump @types/mdast from 4.0.3 to 4.0.4

### :robot: Continuous Integration

- [[`bb08359`](https://github.com/flex-development/docast/commit/bb08359a00d9baf8252a6e00fc976300dcf0c7f3)] **deps:** Bump actions/add-to-project from 1.0.1 to 1.0.2 ([#514](https://github.com/flex-development/docast/issues/514))
- [[`61650a2`](https://github.com/flex-development/docast/commit/61650a22082aae64f171e48a6ec19c07aa42b2bd)] **deps:** Bump actions/checkout from 4.1.3 to 4.1.4 ([#441](https://github.com/flex-development/docast/issues/441))
- [[`5b0ae1f`](https://github.com/flex-development/docast/commit/5b0ae1fc8491ac3bbac7c585f4f868579db45e42)] **deps:** Bump actions/checkout from 4.1.4 to 4.1.5 ([#455](https://github.com/flex-development/docast/issues/455))
- [[`1927365`](https://github.com/flex-development/docast/commit/1927365aaeb349f3970fd10f22d6a6ce5f663083)] **deps:** Bump actions/checkout from 4.1.5 to 4.1.6 ([#464](https://github.com/flex-development/docast/issues/464))
- [[`72ad2f7`](https://github.com/flex-development/docast/commit/72ad2f7f9bcb38088eef7f86ee393413516c6cab)] **deps:** Bump actions/checkout from 4.1.6 to 4.1.7 ([#498](https://github.com/flex-development/docast/issues/498))
- [[`7260d4b`](https://github.com/flex-development/docast/commit/7260d4bc8632182551a4f4ead0b3338bc46b9bdd)] **deps:** Bump actions/create-github-app-token from 1.10.0 to 1.10.1 ([#483](https://github.com/flex-development/docast/issues/483))
- [[`76df6c7`](https://github.com/flex-development/docast/commit/76df6c7b97ac72f4a00aae565589194f2feebdd8)] **deps:** Bump actions/create-github-app-token from 1.10.1 to 1.10.2 ([#515](https://github.com/flex-development/docast/issues/515))
- [[`9f6c43b`](https://github.com/flex-development/docast/commit/9f6c43bc3b517c415e3feaded01259f4015e0bb5)] **deps:** Bump actions/create-github-app-token from 1.10.2 to 1.10.3 ([#521](https://github.com/flex-development/docast/issues/521))
- [[`4e4b529`](https://github.com/flex-development/docast/commit/4e4b5291144df3bde421973b6885d3eafc31af8d)] **deps:** Bump actions/create-github-app-token from 1.9.3 to 1.10.0 ([#446](https://github.com/flex-development/docast/issues/446))
- [[`11efceb`](https://github.com/flex-development/docast/commit/11efceb769c3e25ea36e0cf47a89c17ad7176788)] **deps:** Bump actions/setup-node from 4.0.2 to 4.0.3 ([#537](https://github.com/flex-development/docast/issues/537))
- [[`d19e8a6`](https://github.com/flex-development/docast/commit/d19e8a60293bf187b798213915ee14298da6a797)] **deps:** Bump actions/upload-artifact from 4.3.3 to 4.3.4 ([#532](https://github.com/flex-development/docast/issues/532))
- [[`ca12601`](https://github.com/flex-development/docast/commit/ca12601d59773418e814efc7133eadf144916104)] **deps:** Bump octokit/graphql-action from 2.3.1 to 2.3.2 ([#467](https://github.com/flex-development/docast/issues/467))

### :sparkles: Features

- [[`bad6e24`](https://github.com/flex-development/docast/commit/bad6e2474786c3a9b74d6e6882af2689a487b544)] type metadata

### :house_with_garden: Housekeeping

- [[`d3525a6`](https://github.com/flex-development/docast/commit/d3525a6230df113071101ee8bb1430791a681a94)] `dprint config update`
- [[`bd1058c`](https://github.com/flex-development/docast/commit/bd1058ca64cf71ee2c973b91dbd3c277c0e784b7)] eslint v9 migration

### :mechanical_arm: Refactors

- [[`2641b5f`](https://github.com/flex-development/docast/commit/2641b5fa98dec1c84c08ed599db9ab10df8187b3)] **interfaces:** `CodeSegment`

## [1.0.0-alpha.17](https://github.com/flex-development/docast/compare/1.0.0-alpha.16...1.0.0-alpha.17) (2024-04-24)

### :package: Build

- [[`145a46e`](https://github.com/flex-development/docast/commit/145a46ebb561755af5161d10186196b0a2584f3f)] **deps-dev:** Bump @commitlint/cli from 19.2.2 to 19.3.0 in the commitlint group ([#435](https://github.com/flex-development/docast/issues/435))
- [[`fbed39e`](https://github.com/flex-development/docast/commit/fbed39e507fb839a0a55eba2d0e05bad3f432d09)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#437](https://github.com/flex-development/docast/issues/437))
- [[`5e9a2cf`](https://github.com/flex-development/docast/commit/5e9a2cf9109fce0fec21d0ba2cfab74f2cf0da7c)] **deps-dev:** Bump vite from 5.2.9 to 5.2.10 ([#434](https://github.com/flex-development/docast/issues/434))
- [[`a58bba7`](https://github.com/flex-development/docast/commit/a58bba7392477ed4d085976ccf3ca72d81a67d52)] **deps:** bump @flex-development/unist-util-types from 1.2.0 to 1.3.1

### :robot: Continuous Integration

- [[`06bfb6f`](https://github.com/flex-development/docast/commit/06bfb6f9aef179209a9a717c95307869b5f3554a)] **deps:** Bump actions/checkout from 4.1.2 to 4.1.3 ([#433](https://github.com/flex-development/docast/issues/433))
- [[`b60a45c`](https://github.com/flex-development/docast/commit/b60a45cbc55efddae78e545dbfe13d732a4bc31b)] **deps:** Bump actions/upload-artifact from 4.3.2 to 4.3.3 ([#438](https://github.com/flex-development/docast/issues/438))

## [1.0.0-alpha.16](https://github.com/flex-development/docast/compare/1.0.0-alpha.15...1.0.0-alpha.16) (2024-04-21)

### :package: Build

- [[`7f72e91`](https://github.com/flex-development/docast/commit/7f72e91adf0935041e11ee4d984003ceb5563f10)] **deps-dev:** Bump @commitlint/cli from 19.2.1 to 19.2.2 in the commitlint group ([#425](https://github.com/flex-development/docast/issues/425))
- [[`d9edba7`](https://github.com/flex-development/docast/commit/d9edba7e5b2f034061c2811bc9d2248ddd0cbbd3)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#426](https://github.com/flex-development/docast/issues/426))
- [[`949085f`](https://github.com/flex-development/docast/commit/949085f9f502c34d3ece64ab5527493c147d4c0c)] **deps-dev:** Bump vite from 5.2.8 to 5.2.9 ([#427](https://github.com/flex-development/docast/issues/427))
- [[`2d0a6d9`](https://github.com/flex-development/docast/commit/2d0a6d90d613852d8b5b128e5fbe976b60987f88)] **deps:** `peerDependencies` -> `dependencies`

### :robot: Continuous Integration

- [[`c3d225c`](https://github.com/flex-development/docast/commit/c3d225c8f00eebb23fdcdd2f82f672dd89794c9f)] **deps:** Bump actions/upload-artifact from 4.3.1 to 4.3.2 ([#429](https://github.com/flex-development/docast/issues/429))
- [[`0ab0306`](https://github.com/flex-development/docast/commit/0ab0306da9ac623068fd532f4de8a0052bacb74f)] **deps:** Bump octokit/graphql-action from 2.3.0 to 2.3.1 ([#428](https://github.com/flex-development/docast/issues/428))

## [1.0.0-alpha.15](https://github.com/flex-development/docast/compare/1.0.0-alpha.14...1.0.0-alpha.15) (2024-04-12)

### ⚠ BREAKING CHANGES

- **nodes:** `Comment#children`
- **types:** `TagName`
- **types:** `AnyNode`, `AnyParent`, `Child`

### :package: Build

- [[`c8a7574`](https://github.com/flex-development/docast/commit/c8a7574f6dd37b74eeca4576f8be871cfdc5a34b)] **deps-dev:** Bump @arethetypeswrong/cli from 0.13.10 to 0.14.0 ([#359](https://github.com/flex-development/docast/issues/359))
- [[`44fc608`](https://github.com/flex-development/docast/commit/44fc608fc73a4658ddaa7a1415328ea4ffaa51a1)] **deps-dev:** Bump @arethetypeswrong/cli from 0.14.0 to 0.14.1 ([#362](https://github.com/flex-development/docast/issues/362))
- [[`4e56092`](https://github.com/flex-development/docast/commit/4e56092fb45b338306c763dba169b75736931a2e)] **deps-dev:** Bump @arethetypeswrong/cli from 0.14.1 to 0.15.0 ([#368](https://github.com/flex-development/docast/issues/368))
- [[`7e0bc1e`](https://github.com/flex-development/docast/commit/7e0bc1ee61911957252c54a3a54c1a21f20a376c)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.0 to 0.15.1 ([#379](https://github.com/flex-development/docast/issues/379))
- [[`55afa87`](https://github.com/flex-development/docast/commit/55afa871a7ecf016197d8ea402b9c36e36e4ed94)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.1 to 0.15.2 ([#389](https://github.com/flex-development/docast/issues/389))
- [[`d76d0f5`](https://github.com/flex-development/docast/commit/d76d0f527ef0a9bb7f27fc35104da9c1cc28ddcc)] **deps-dev:** Bump @arethetypeswrong/cli from 0.15.2 to 0.15.3 ([#416](https://github.com/flex-development/docast/issues/416))
- [[`b78a0bb`](https://github.com/flex-development/docast/commit/b78a0bb3b8885b5d896f999fa54a575712c798bf)] **deps-dev:** Bump cspell from 8.3.2 to 8.4.1 ([#356](https://github.com/flex-development/docast/issues/356))
- [[`be2f72e`](https://github.com/flex-development/docast/commit/be2f72e1042fe475c58b2ff0aa58ae5f89142515)] **deps-dev:** Bump cspell from 8.4.1 to 8.5.0 ([#371](https://github.com/flex-development/docast/issues/371))
- [[`d87fe90`](https://github.com/flex-development/docast/commit/d87fe909a948bbeb3894eda37ee6fb3868daac58)] **deps-dev:** Bump cspell from 8.5.0 to 8.6.0 ([#375](https://github.com/flex-development/docast/issues/375))
- [[`9cf8bde`](https://github.com/flex-development/docast/commit/9cf8bde70e28548b072be34fd2b9d8eff0339ddb)] **deps-dev:** Bump cspell from 8.6.0 to 8.6.1 ([#400](https://github.com/flex-development/docast/issues/400))
- [[`7c106f0`](https://github.com/flex-development/docast/commit/7c106f0b85a7766fc6f60440ec5c5569d03397af)] **deps-dev:** Bump cspell from 8.6.1 to 8.7.0 ([#420](https://github.com/flex-development/docast/issues/420))
- [[`aff5db0`](https://github.com/flex-development/docast/commit/aff5db08176ad097591f4addc41411be6460a918)] **deps-dev:** Bump dprint from 0.45.0 to 0.45.1 ([#414](https://github.com/flex-development/docast/issues/414))
- [[`da561af`](https://github.com/flex-development/docast/commit/da561af40576bfd2b31485ee109c8721c6b5064c)] **deps-dev:** Bump esbuild from 0.20.0 to 0.20.1 ([#352](https://github.com/flex-development/docast/issues/352))
- [[`ad7c286`](https://github.com/flex-development/docast/commit/ad7c28633aa96e8b4d68f6c8c6d49dc56be60054)] **deps-dev:** Bump esbuild from 0.20.1 to 0.20.2 ([#385](https://github.com/flex-development/docast/issues/385))
- [[`0e1ecb3`](https://github.com/flex-development/docast/commit/0e1ecb310ad7e2c2dfbec14fff4d5c7f52fb3e92)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.1.0 to 48.2.0 ([#363](https://github.com/flex-development/docast/issues/363))
- [[`8e3e206`](https://github.com/flex-development/docast/commit/8e3e20645c198b40da5c17b00e094680ccb335c7)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.0 to 48.2.1 ([#378](https://github.com/flex-development/docast/issues/378))
- [[`12093c7`](https://github.com/flex-development/docast/commit/12093c7a324261f006d3bc5d3fde1fbd84211a02)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.1 to 48.2.2 ([#402](https://github.com/flex-development/docast/issues/402))
- [[`92c76d9`](https://github.com/flex-development/docast/commit/92c76d983d6c8b255fe8b53a566230d8f78e0104)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.2.2 to 48.2.3 ([#412](https://github.com/flex-development/docast/issues/412))
- [[`c7c29f5`](https://github.com/flex-development/docast/commit/c7c29f58f7be8ad3bc0827dd907f0528ae16d2f9)] **deps-dev:** Bump eslint-plugin-jsonc from 2.13.0 to 2.14.1 ([#391](https://github.com/flex-development/docast/issues/391))
- [[`d846992`](https://github.com/flex-development/docast/commit/d846992bdf02180561ea9b228511369cea3ce87e)] **deps-dev:** Bump eslint-plugin-jsonc from 2.14.1 to 2.15.0 ([#406](https://github.com/flex-development/docast/issues/406))
- [[`a080b7c`](https://github.com/flex-development/docast/commit/a080b7c727c5ed42eb671ba172cea68cdcccdc7c)] **deps-dev:** Bump eslint-plugin-jsonc from 2.15.0 to 2.15.1 ([#422](https://github.com/flex-development/docast/issues/422))
- [[`5197d51`](https://github.com/flex-development/docast/commit/5197d51d7fc2012dd3060d6af8f16b37a264e1ea)] **deps-dev:** Bump eslint-plugin-markdown from 3.0.1 to 4.0.1 ([#377](https://github.com/flex-development/docast/issues/377))
- [[`9084745`](https://github.com/flex-development/docast/commit/908474566c4ab37cc11e77aa92672f5cd3c210cc)] **deps-dev:** Bump eslint-plugin-unicorn from 51.0.1 to 52.0.0 ([#410](https://github.com/flex-development/docast/issues/410))
- [[`4ae0b84`](https://github.com/flex-development/docast/commit/4ae0b84c5e086b210e2e72bbbb02c9dc78962693)] **deps-dev:** Bump eslint-plugin-yml from 1.12.2 to 1.13.1 ([#390](https://github.com/flex-development/docast/issues/390))
- [[`81053c2`](https://github.com/flex-development/docast/commit/81053c28697eb6dd44f35b187985ef238933c2a3)] **deps-dev:** Bump eslint-plugin-yml from 1.13.1 to 1.13.2 ([#396](https://github.com/flex-development/docast/issues/396))
- [[`2bda3e8`](https://github.com/flex-development/docast/commit/2bda3e8c0b94210451d1c2c7d4e40176aa1a75a1)] **deps-dev:** Bump eslint-plugin-yml from 1.13.2 to 1.14.0 ([#407](https://github.com/flex-development/docast/issues/407))
- [[`483eb90`](https://github.com/flex-development/docast/commit/483eb906859d248ef116b6b99d68d35f6c47d01b)] **deps-dev:** Bump the commitlint group with 1 update ([#380](https://github.com/flex-development/docast/issues/380))
- [[`5f1f88d`](https://github.com/flex-development/docast/commit/5f1f88dd5ae6866931b6a1a24f1354a798564efe)] **deps-dev:** Bump the commitlint group with 1 update ([#384](https://github.com/flex-development/docast/issues/384))
- [[`18dd272`](https://github.com/flex-development/docast/commit/18dd272760ae47f0361a0ac1689e57fd518fd1bf)] **deps-dev:** Bump the commitlint group with 1 update ([#387](https://github.com/flex-development/docast/issues/387))
- [[`13b4610`](https://github.com/flex-development/docast/commit/13b4610808d12e25d18d98c38bb6a9db356a53f2)] **deps-dev:** Bump the commitlint group with 2 updates ([#369](https://github.com/flex-development/docast/issues/369))
- [[`6367684`](https://github.com/flex-development/docast/commit/6367684ae270b155aec08ed3f1537e1b51ead13d)] **deps-dev:** Bump the eslint group with 1 update ([#364](https://github.com/flex-development/docast/issues/364))
- [[`b80d3db`](https://github.com/flex-development/docast/commit/b80d3db6469e5f35dd1bb9b38b9eb3ec4205f87e)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#354](https://github.com/flex-development/docast/issues/354))
- [[`a1c8d98`](https://github.com/flex-development/docast/commit/a1c8d98c6bc778fdf39b6f0f3e5968ed46966647)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#366](https://github.com/flex-development/docast/issues/366))
- [[`62706b4`](https://github.com/flex-development/docast/commit/62706b44d62d54bfde46b52fda305283d48cacc3)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#373](https://github.com/flex-development/docast/issues/373))
- [[`8e2a161`](https://github.com/flex-development/docast/commit/8e2a161ec5bea6cf389585a232a9ca62e9ab74c7)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#381](https://github.com/flex-development/docast/issues/381))
- [[`be9b78e`](https://github.com/flex-development/docast/commit/be9b78ea9ebda57ba24d46573770a03ce2628c36)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#388](https://github.com/flex-development/docast/issues/388))
- [[`65de7ea`](https://github.com/flex-development/docast/commit/65de7eab091c4fcf944e21e762cbc0a5b506060d)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#399](https://github.com/flex-development/docast/issues/399))
- [[`dd8ed3a`](https://github.com/flex-development/docast/commit/dd8ed3ad6c800729e26b028cbd940d8a440c7243)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#405](https://github.com/flex-development/docast/issues/405))
- [[`2f0c922`](https://github.com/flex-development/docast/commit/2f0c9223b0e59ac967bcc3d1d85ffbdba046355b)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#417](https://github.com/flex-development/docast/issues/417))
- [[`7eee182`](https://github.com/flex-development/docast/commit/7eee1822ef4f6478f9cbab19ecb333d74338d4a0)] **deps-dev:** Bump the vitest group with 1 update ([#351](https://github.com/flex-development/docast/issues/351))
- [[`41cb448`](https://github.com/flex-development/docast/commit/41cb448625c1172e146fb1c5db6bcc64acc4e99d)] **deps-dev:** Bump the vitest group with 1 update ([#358](https://github.com/flex-development/docast/issues/358))
- [[`c0ed007`](https://github.com/flex-development/docast/commit/c0ed0071521b7d04f1dbf44a8c9562848db2936f)] **deps-dev:** Bump the vitest group with 1 update ([#386](https://github.com/flex-development/docast/issues/386))
- [[`0d446a1`](https://github.com/flex-development/docast/commit/0d446a1a4b0ec1186b63dc6d4e5e4caaa683cd8f)] **deps-dev:** bump typescript from 5.3.3 to 5.4.0-beta
- [[`b1756f9`](https://github.com/flex-development/docast/commit/b1756f9455cd20d34abf4c2c3f94ca6ddcb81315)] **deps-dev:** bump typescript from 5.4.0-beta to 5.4.5
- [[`b41dfc2`](https://github.com/flex-development/docast/commit/b41dfc23f056535195c76e16452982664ce50ceb)] **deps-dev:** bump vite from 5.1.2 to 5.1.3
- [[`761dbf8`](https://github.com/flex-development/docast/commit/761dbf80ac106e7779cc206e10e91de012f054ce)] **deps-dev:** Bump vite from 5.1.3 to 5.1.4 ([#361](https://github.com/flex-development/docast/issues/361))
- [[`e0a6331`](https://github.com/flex-development/docast/commit/e0a6331d294bb09983dcf00ed267053378448db2)] **deps-dev:** Bump vite from 5.1.4 to 5.1.5 ([#374](https://github.com/flex-development/docast/issues/374))
- [[`c123a62`](https://github.com/flex-development/docast/commit/c123a62e697a90fd2536b513d8994cf2ef26dfe5)] **deps-dev:** Bump vite from 5.1.5 to 5.1.6 ([#382](https://github.com/flex-development/docast/issues/382))
- [[`6e87997`](https://github.com/flex-development/docast/commit/6e879979baf2db95a9ba9992f78fa41c1005f753)] **deps-dev:** Bump vite from 5.1.6 to 5.2.2 ([#394](https://github.com/flex-development/docast/issues/394))
- [[`ad06ed6`](https://github.com/flex-development/docast/commit/ad06ed69f6043c08c4eaad06bb331ea09a962f31)] **deps-dev:** Bump vite from 5.2.2 to 5.2.6 ([#397](https://github.com/flex-development/docast/issues/397))
- [[`f92eec7`](https://github.com/flex-development/docast/commit/f92eec77923faedff0df8fd23ba5690cc98a7aaa)] **deps-dev:** Bump vite from 5.2.6 to 5.2.7 ([#403](https://github.com/flex-development/docast/issues/403))
- [[`46a0723`](https://github.com/flex-development/docast/commit/46a0723d2edbb54a5becc57980a4c4a227c1a3e4)] **deps-dev:** Bump vite from 5.2.7 to 5.2.8 ([#409](https://github.com/flex-development/docast/issues/409))
- [[`33e3daf`](https://github.com/flex-development/docast/commit/33e3dafbc18a695923a452d238d31d9d29d89f09)] **deps:** Bump ip from 2.0.0 to 2.0.1 ([#357](https://github.com/flex-development/docast/issues/357))
- [[`3c13df8`](https://github.com/flex-development/docast/commit/3c13df81a5cee273096e93f1402730253eb2692a)] **deps:** Bump tar from 6.1.13 to 6.2.1 ([#418](https://github.com/flex-development/docast/issues/418))

### :robot: Continuous Integration

- [[`8db2de2`](https://github.com/flex-development/docast/commit/8db2de2691e31fdc3678f9c1672b3d6355334d26)] **deps:** Bump actions/add-to-project from 0.5.0 to 0.6.0 ([#365](https://github.com/flex-development/docast/issues/365))
- [[`c6571bf`](https://github.com/flex-development/docast/commit/c6571bff023263c2af4b08ab69edfe52c7be43dd)] **deps:** Bump actions/add-to-project from 0.6.0 to 0.6.1 ([#392](https://github.com/flex-development/docast/issues/392))
- [[`414cb96`](https://github.com/flex-development/docast/commit/414cb9625d37482b928345b997300c9853ab1a57)] **deps:** Bump actions/add-to-project from 0.6.1 to 1.0.0 ([#401](https://github.com/flex-development/docast/issues/401))
- [[`2d91cf6`](https://github.com/flex-development/docast/commit/2d91cf63cb4925a2af8c5ddb2dca2bcd72065d7c)] **deps:** Bump actions/add-to-project from 1.0.0 to 1.0.1 ([#421](https://github.com/flex-development/docast/issues/421))
- [[`3042477`](https://github.com/flex-development/docast/commit/3042477d1eaa784f0bb42e75c069c7ea5cfbde56)] **deps:** Bump actions/cache from 4.0.0 to 4.0.1 ([#370](https://github.com/flex-development/docast/issues/370))
- [[`af56908`](https://github.com/flex-development/docast/commit/af5690812e0fe26ae4b1ee72eeb9b031732e1e48)] **deps:** Bump actions/cache from 4.0.1 to 4.0.2 ([#393](https://github.com/flex-development/docast/issues/393))
- [[`c28be3c`](https://github.com/flex-development/docast/commit/c28be3cd12eb41a9b968d450eeb45d447905d8f3)] **deps:** Bump actions/checkout from 4.1.1 to 4.1.2 ([#383](https://github.com/flex-development/docast/issues/383))
- [[`96d19cd`](https://github.com/flex-development/docast/commit/96d19cded38cae87401547be2aad79c197db914b)] **deps:** Bump actions/create-github-app-token from 1.8.0 to 1.8.1 ([#360](https://github.com/flex-development/docast/issues/360))
- [[`cae40e7`](https://github.com/flex-development/docast/commit/cae40e7cced5dc13ded7b693418be26a43e876f8)] **deps:** Bump actions/create-github-app-token from 1.8.1 to 1.9.0 ([#372](https://github.com/flex-development/docast/issues/372))
- [[`81df793`](https://github.com/flex-development/docast/commit/81df7931cb93f6541e1e2427f10705b5fc951fd7)] **deps:** Bump actions/create-github-app-token from 1.9.0 to 1.9.1 ([#398](https://github.com/flex-development/docast/issues/398))
- [[`de08eeb`](https://github.com/flex-development/docast/commit/de08eeb89bad38f186ead2626800e3ead1f738fe)] **deps:** Bump actions/create-github-app-token from 1.9.1 to 1.9.2 ([#404](https://github.com/flex-development/docast/issues/404))
- [[`e7baba2`](https://github.com/flex-development/docast/commit/e7baba26cfb7e51e43e6184e042e14f5291f8848)] **deps:** bump actions/create-github-app-token from 1.9.2 to 1.9.3 ([#411](https://github.com/flex-development/docast/issues/411))
- [[`1e5edb7`](https://github.com/flex-development/docast/commit/1e5edb7943cec44f1d68746953eee65e0df7cb03)] **deps:** Bump octokit/graphql-action from 2.2.25 to 2.3.0 ([#408](https://github.com/flex-development/docast/issues/408))
- [[`d75da6b`](https://github.com/flex-development/docast/commit/d75da6b7aadee94fbf5b311dab15aed4f4cb65c5)] **workflows:** [`ci`] use `secrets.GH_REGISTRY_TOKEN`
- [[`cfa5e8d`](https://github.com/flex-development/docast/commit/cfa5e8d411065c63d4d32541e49e045026ecdfc8)] **workflows:** [`lock-inactive-threads`] use bot token
- [[`647ffca`](https://github.com/flex-development/docast/commit/647ffca336863004e4cb71dfea91e03cd5af7b98)] **workflows:** [`no-response`] use bot token
- [[`effd417`](https://github.com/flex-development/docast/commit/effd4177bd7a18ac32261d8977ecb1c034ea95c3)] **workflows:** [`release`] remove `close-issues` step

### :pencil: Documentation

- [[`7a7c60d`](https://github.com/flex-development/docast/commit/7a7c60d60ade3d815dda51e05138b074632e35df)] [`BlockTag`] update `children` definition
- [[`937555e`](https://github.com/flex-development/docast/commit/937555ec98502479c6ea5b713454eb58c2236a98)] [`Comment`] update `children` definition
- [[`1a66c46`](https://github.com/flex-development/docast/commit/1a66c465983badba2dc3843910a327d5cf8cf6e9)] [`Parent`] update content model description
- [[`dcf75b4`](https://github.com/flex-development/docast/commit/dcf75b48c47fadddbb94fc847610ccda490bfaae)] [toc] add `TagName`
- [[`1ba9804`](https://github.com/flex-development/docast/commit/1ba9804b071f006deac22b3ca729d6483fc4c4ce)] add `docast-util-from-docs` to list of utilities
- [[`7c4355b`](https://github.com/flex-development/docast/commit/7c4355b9c5379052d84857b8d6ce1a7e4e66133e)] tag names and content
- [[`9cbbe06`](https://github.com/flex-development/docast/commit/9cbbe0616c9b2aeb3440fa1d6827f792be6c84e3)] update install instructions

### :sparkles: Features

- [[`f9692c5`](https://github.com/flex-development/docast/commit/f9692c5116855f97d1f23bae6543eee33d973a69)] **content:** `NodeMap`
- [[`0948945`](https://github.com/flex-development/docast/commit/0948945879b0c39d529c4e45ed272ed23b162d87)] **types:** `AnyNode`, `AnyParent`, `Child`
- [[`a86be18`](https://github.com/flex-development/docast/commit/a86be18fbbe2b0d81e95dbd73fb023a871234fd0)] **types:** `TagName`

### :house_with_garden: Housekeeping

- [[`65f2bf5`](https://github.com/flex-development/docast/commit/65f2bf5d77b70b6521ca8a58afd618626c1ad89a)] **tests:** fix frozen ci tests
- [[`02c7b7d`](https://github.com/flex-development/docast/commit/02c7b7d20c91350840acc6e395e73b60e4a42589)] **tests:** fix test runner

### :mechanical_arm: Refactors

- [[`b8e7388`](https://github.com/flex-development/docast/commit/b8e7388bfcc1de8c51924a36815e30b3df4654a0)] **nodes:** [`Root`] allow `position`
- [[`c178afd`](https://github.com/flex-development/docast/commit/c178afd863df92715c0560970e2062b1eded2e70)] **nodes:** `Comment#children`

## [1.0.0-alpha.14](https://github.com/flex-development/docast/compare/1.0.0-alpha.13...1.0.0-alpha.14) (2024-02-15)

### ⚠ BREAKING CHANGES

- **mixins:** remove `Tag#prefix`
- **nodes:** camelcase node types
- **spec:** rewrite specification

### :package: Build

- [[`6367ddb`](https://github.com/flex-development/docast/commit/6367ddb55ec66138ea6c79737df6344f3f494cce)] **deps-dev:** Bump @arethetypeswrong/cli from 0.13.6 to 0.13.8 ([#334](https://github.com/flex-development/docast/issues/334))
- [[`569493c`](https://github.com/flex-development/docast/commit/569493c17dddb27b89605e8d604421e35120ed2e)] **deps-dev:** Bump @arethetypeswrong/cli from 0.13.8 to 0.13.9 ([#341](https://github.com/flex-development/docast/issues/341))
- [[`41f3740`](https://github.com/flex-development/docast/commit/41f37407e04b2fd4a58d899397df98045f05f9fb)] **deps-dev:** Bump @arethetypeswrong/cli from 0.13.9 to 0.13.10 ([#344](https://github.com/flex-development/docast/issues/344))
- [[`8678a83`](https://github.com/flex-development/docast/commit/8678a83db978c1fc53c0ac889431fcdd2286569a)] **deps-dev:** Bump @arethetypeswrong/cli from 0.7.0 to 0.7.1 ([#242](https://github.com/flex-development/docast/issues/242))
- [[`2aa4dcb`](https://github.com/flex-development/docast/commit/2aa4dcb7da8757198170f58c1a069fb4c57c7fa2)] **deps-dev:** Bump @flex-development/decorator-regex from 1.0.0 to 2.0.0 ([#238](https://github.com/flex-development/docast/issues/238))
- [[`48c06e5`](https://github.com/flex-development/docast/commit/48c06e5af03f64ecafe7b0aa1fb8abcca94b5104)] **deps-dev:** Bump @flex-development/mkbuild from 1.0.0-alpha.20 to 1.0.0-alpha.21 ([#254](https://github.com/flex-development/docast/issues/254))
- [[`303b262`](https://github.com/flex-development/docast/commit/303b262a9e410a2952ca7a032ea1b7e3444051b9)] **deps-dev:** Bump @flex-development/mkbuild from 1.0.0-alpha.21 to 1.0.0-alpha.23 ([#288](https://github.com/flex-development/docast/issues/288))
- [[`70ed153`](https://github.com/flex-development/docast/commit/70ed1534dc73c95fd3043f9bc0a050f1639a12ad)] **deps-dev:** Bump @flex-development/mlly from 1.0.0-alpha.15 to 1.0.0-alpha.16 ([#243](https://github.com/flex-development/docast/issues/243))
- [[`fb6899c`](https://github.com/flex-development/docast/commit/fb6899cd68fd06788b2defa7d03686adc4d934b1)] **deps-dev:** Bump @flex-development/mlly from 1.0.0-alpha.16 to 1.0.0-alpha.17 ([#256](https://github.com/flex-development/docast/issues/256))
- [[`0915655`](https://github.com/flex-development/docast/commit/09156552cffd44dcd80c236d59364617e126c76a)] **deps-dev:** Bump @flex-development/pathe from 1.0.3 to 2.0.0 ([#234](https://github.com/flex-development/docast/issues/234))
- [[`49a3043`](https://github.com/flex-development/docast/commit/49a30433732f7ee87dd1f98bc0c15c567df0c546)] **deps-dev:** Bump @flex-development/tsconfig-utils from 1.1.2 to 2.0.0 ([#250](https://github.com/flex-development/docast/issues/250))
- [[`34b141f`](https://github.com/flex-development/docast/commit/34b141f5d588fad3ef247f71fa6064a87b07d8ea)] **deps-dev:** Bump @flex-development/tsconfig-utils from 2.0.0 to 2.0.1 ([#255](https://github.com/flex-development/docast/issues/255))
- [[`24db841`](https://github.com/flex-development/docast/commit/24db84121ccd464f73e31942fdbc209d3d7a2ec3)] **deps-dev:** Bump @flex-development/tsconfig-utils from 2.0.1 to 2.0.2 ([#269](https://github.com/flex-development/docast/issues/269))
- [[`547ad42`](https://github.com/flex-development/docast/commit/547ad423bc019645bc574062abf521dce92c1328)] **deps-dev:** bump @types/node from 20.11.14 to 20.11.19
- [[`c472e81`](https://github.com/flex-development/docast/commit/c472e813b8a878541f0c4fca8f383120b8dabed9)] **deps-dev:** Bump chai from 4.3.7 to 4.3.8 ([#293](https://github.com/flex-development/docast/issues/293))
- [[`6669e10`](https://github.com/flex-development/docast/commit/6669e10ca7e4425b3ed4ad7003507fd112bffdb8)] **deps-dev:** Bump cspell from 6.31.2 to 6.31.3 ([#253](https://github.com/flex-development/docast/issues/253))
- [[`0299dfa`](https://github.com/flex-development/docast/commit/0299dfa4356055d21214bf5297074b9e382a00fa)] **deps-dev:** Bump esbuild from 0.18.17 to 0.18.19 ([#246](https://github.com/flex-development/docast/issues/246))
- [[`1a81675`](https://github.com/flex-development/docast/commit/1a81675e2414185ed377356df6b97ba1a9643d37)] **deps-dev:** Bump esbuild from 0.18.19 to 0.18.20 ([#252](https://github.com/flex-development/docast/issues/252))
- [[`f3fa9cd`](https://github.com/flex-development/docast/commit/f3fa9cd839a512cfedb42b5e9f84d5c2625702c5)] **deps-dev:** Bump esbuild from 0.18.20 to 0.19.0 ([#257](https://github.com/flex-development/docast/issues/257))
- [[`40530da`](https://github.com/flex-development/docast/commit/40530daf492273c01b52ea8a681592134c303fb4)] **deps-dev:** Bump esbuild from 0.19.0 to 0.19.2 ([#270](https://github.com/flex-development/docast/issues/270))
- [[`1d1562c`](https://github.com/flex-development/docast/commit/1d1562c84752da6f5b9954b7840489b8c11316f9)] **deps-dev:** Bump eslint from 8.45.0 to 8.46.0 ([#231](https://github.com/flex-development/docast/issues/231))
- [[`d59abcd`](https://github.com/flex-development/docast/commit/d59abcda11d5c9246b69c6d747840c297cb12fb1)] **deps-dev:** Bump eslint from 8.46.0 to 8.47.0 ([#264](https://github.com/flex-development/docast/issues/264))
- [[`0f79ba8`](https://github.com/flex-development/docast/commit/0f79ba8dc13bcf75d5d7c8db07268eb420caf612)] **deps-dev:** Bump eslint-config-prettier from 8.10.0 to 9.0.0 ([#247](https://github.com/flex-development/docast/issues/247))
- [[`fed6401`](https://github.com/flex-development/docast/commit/fed64013120df9536611c691062acbc3a3d8dc37)] **deps-dev:** Bump eslint-config-prettier from 8.8.0 to 8.9.0 ([#229](https://github.com/flex-development/docast/issues/229))
- [[`d8d8d9c`](https://github.com/flex-development/docast/commit/d8d8d9c27ef881d62fbced8d8cec674b05a2616e)] **deps-dev:** Bump eslint-config-prettier from 8.9.0 to 8.10.0 ([#241](https://github.com/flex-development/docast/issues/241))
- [[`9147303`](https://github.com/flex-development/docast/commit/9147303cbb5f616099f37544ac23912df5f81029)] **deps-dev:** Bump eslint-import-resolver-typescript from 3.5.5 to 3.6.0 ([#259](https://github.com/flex-development/docast/issues/259))
- [[`ea8ba0a`](https://github.com/flex-development/docast/commit/ea8ba0ae8aefefacad5d6cf64c7a54dfdb301a9a)] **deps-dev:** Bump eslint-plugin-import from 2.27.5 to 2.28.0 ([#230](https://github.com/flex-development/docast/issues/230))
- [[`57c4d16`](https://github.com/flex-development/docast/commit/57c4d1607dd673e676eae31a060c59e8a413ffc5)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.0.4 to 48.0.5 ([#324](https://github.com/flex-development/docast/issues/324))
- [[`419af74`](https://github.com/flex-development/docast/commit/419af74c059940bf9b468a2d3df0fbc5e971621d)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.0.5 to 48.0.6 ([#327](https://github.com/flex-development/docast/issues/327))
- [[`53b0760`](https://github.com/flex-development/docast/commit/53b07603fde95c13979b45971cb75c3b3e4e59d9)] **deps-dev:** Bump eslint-plugin-jsdoc from 48.0.6 to 48.1.0 ([#342](https://github.com/flex-development/docast/issues/342))
- [[`6b9afcf`](https://github.com/flex-development/docast/commit/6b9afcf0763ff99c4c69d619a49b461eb62bec2a)] **deps-dev:** Bump eslint-plugin-markdown from 3.0.0 to 3.0.1 ([#232](https://github.com/flex-development/docast/issues/232))
- [[`2f53a93`](https://github.com/flex-development/docast/commit/2f53a93646637d1ec8b8a6b965f715466d169750)] **deps-dev:** Bump eslint-plugin-markdownlint from 0.4.1 to 0.5.0 ([#268](https://github.com/flex-development/docast/issues/268))
- [[`92d03b1`](https://github.com/flex-development/docast/commit/92d03b1c2e0000e6995c274d888e8239102d58d4)] **deps-dev:** Bump eslint-plugin-unicorn from 50.0.1 to 51.0.0 ([#323](https://github.com/flex-development/docast/issues/323))
- [[`a0f9527`](https://github.com/flex-development/docast/commit/a0f952702631c754fda2e383d003c1a2faec584e)] **deps-dev:** Bump eslint-plugin-unicorn from 51.0.0 to 51.0.1 ([#326](https://github.com/flex-development/docast/issues/326))
- [[`a09a3cd`](https://github.com/flex-development/docast/commit/a09a3cdb2a9c8c8805641ce9873f9cd11a355d52)] **deps-dev:** Bump graphql from 16.7.1 to 16.8.0 ([#272](https://github.com/flex-development/docast/issues/272))
- [[`d12d754`](https://github.com/flex-development/docast/commit/d12d754d645608ef222ad1fe0ccd480539030cdf)] **deps-dev:** Bump graphql from 16.8.0 to 16.8.1 ([#299](https://github.com/flex-development/docast/issues/299))
- [[`24e42d4`](https://github.com/flex-development/docast/commit/24e42d4c690ee461529a7303fbae600e75997055)] **deps-dev:** Bump husky from 9.0.10 to 9.0.11 ([#343](https://github.com/flex-development/docast/issues/343))
- [[`82ede0b`](https://github.com/flex-development/docast/commit/82ede0b1531a5a205068fccdc03a66aa8a434449)] **deps-dev:** Bump husky from 9.0.7 to 9.0.10 ([#320](https://github.com/flex-development/docast/issues/320))
- [[`117a47b`](https://github.com/flex-development/docast/commit/117a47b5971b3067331056815d15e7cf45838afa)] **deps-dev:** Bump lint-staged from 15.2.0 to 15.2.1 ([#319](https://github.com/flex-development/docast/issues/319))
- [[`7eeec71`](https://github.com/flex-development/docast/commit/7eeec715b3032866d81e6c23c6b64c03f9a43891)] **deps-dev:** Bump lint-staged from 15.2.1 to 15.2.2 ([#328](https://github.com/flex-development/docast/issues/328))
- [[`947b9e3`](https://github.com/flex-development/docast/commit/947b9e3d94966290bf407f4c871ea1744755debe)] **deps-dev:** Bump prettier from 3.0.0 to 3.0.1 ([#240](https://github.com/flex-development/docast/issues/240))
- [[`5b429bf`](https://github.com/flex-development/docast/commit/5b429bfd3bbd6745faed35c2402c38e0c37619dd)] **deps-dev:** Bump prettier from 3.2.4 to 3.2.5 ([#321](https://github.com/flex-development/docast/issues/321))
- [[`0ee3d16`](https://github.com/flex-development/docast/commit/0ee3d16b377e8c6ec7afc7b7609f8803930747b5)] **deps-dev:** Bump the commitlint group with 1 update ([#258](https://github.com/flex-development/docast/issues/258))
- [[`129c640`](https://github.com/flex-development/docast/commit/129c640e73b3f62ac7e2f7124841842384d3b445)] **deps-dev:** Bump the commitlint group with 2 updates ([#339](https://github.com/flex-development/docast/issues/339))
- [[`5511dae`](https://github.com/flex-development/docast/commit/5511dae043194071ce3e1a341b134c224f926da2)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#235](https://github.com/flex-development/docast/issues/235))
- [[`c7f6edd`](https://github.com/flex-development/docast/commit/c7f6eddec25859849ef1ae86d0b033dcd25bd8eb)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#248](https://github.com/flex-development/docast/issues/248))
- [[`9c190f1`](https://github.com/flex-development/docast/commit/9c190f1d2ce85e0759ff8bfaf3b0590bf069f792)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#267](https://github.com/flex-development/docast/issues/267))
- [[`576d207`](https://github.com/flex-development/docast/commit/576d20768ee1904d8ae15fe970c0aa8d1a98ffec)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#292](https://github.com/flex-development/docast/issues/292))
- [[`48d9433`](https://github.com/flex-development/docast/commit/48d943345ecd6e23a2beae72b7d15d4bfdf18093)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#300](https://github.com/flex-development/docast/issues/300))
- [[`c809203`](https://github.com/flex-development/docast/commit/c809203ff03b9f2a62776b3b9d9900ee89cf838b)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#322](https://github.com/flex-development/docast/issues/322))
- [[`2d1db28`](https://github.com/flex-development/docast/commit/2d1db28bf0c1cdb3231e1729db25c5c9ea5e310e)] **deps-dev:** Bump the typescript-eslint group with 2 updates ([#340](https://github.com/flex-development/docast/issues/340))
- [[`ff79013`](https://github.com/flex-development/docast/commit/ff79013eba11671ac887ba127d3bd620e9b1f350)] **deps-dev:** Bump the vitest group with 1 update ([#237](https://github.com/flex-development/docast/issues/237))
- [[`2ad5015`](https://github.com/flex-development/docast/commit/2ad5015401f1da65f9716e211b7de6cceae4cac9)] **deps-dev:** Bump vite from 4.4.7 to 4.4.8 ([#239](https://github.com/flex-development/docast/issues/239))
- [[`bd61d10`](https://github.com/flex-development/docast/commit/bd61d102f82621c318f86ff04d2b0e7c450bfcec)] **deps-dev:** Bump vite from 4.4.8 to 4.4.9 ([#251](https://github.com/flex-development/docast/issues/251))
- [[`144bd25`](https://github.com/flex-development/docast/commit/144bd250324e72d39d3b584dff461dddc0bcacc9)] **deps-dev:** Bump vite from 5.0.12 to 5.1.0 ([#335](https://github.com/flex-development/docast/issues/335))
- [[`746899d`](https://github.com/flex-development/docast/commit/746899d86df76864581e8b8f002c89a9455e374e)] **deps-dev:** Bump vite from 5.1.0 to 5.1.1 ([#338](https://github.com/flex-development/docast/issues/338))
- [[`1760415`](https://github.com/flex-development/docast/commit/1760415b3808f2da76f74c493b34cdea274909d7)] **deps-dev:** Bump vite from 5.1.1 to 5.1.2 ([#345](https://github.com/flex-development/docast/issues/345))
- [[`4749a98`](https://github.com/flex-development/docast/commit/4749a9829e7c266a9f5271e92a1a4efff341acbe)] **deps-dev:** Bump vite-tsconfig-paths from 4.2.3 to 4.3.1 ([#317](https://github.com/flex-development/docast/issues/317))
- [[`800cf9a`](https://github.com/flex-development/docast/commit/800cf9ac95f85f95eae1a22f6e9c1fbdaa4b60b6)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.12 to 6.0.0-alpha.13 ([#233](https://github.com/flex-development/docast/issues/233))
- [[`e018098`](https://github.com/flex-development/docast/commit/e0180983fb35cf56ed6ec8521dcea080b50e4b90)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.13 to 6.0.0-alpha.14 ([#236](https://github.com/flex-development/docast/issues/236))
- [[`78e605b`](https://github.com/flex-development/docast/commit/78e605b8998992067c2c39f5ec57b418b5e5c3ee)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.14 to 6.0.0-alpha.15 ([#244](https://github.com/flex-development/docast/issues/244))
- [[`00850fa`](https://github.com/flex-development/docast/commit/00850fa5c37c361affb4573bd56c3d9921f64a27)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.15 to 6.0.0-alpha.16 ([#249](https://github.com/flex-development/docast/issues/249))
- [[`a2241ed`](https://github.com/flex-development/docast/commit/a2241eda9a7d8f5c5a58672d63b194ddb296903e)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.16 to 6.0.0-alpha.18 ([#260](https://github.com/flex-development/docast/issues/260))
- [[`cee05f5`](https://github.com/flex-development/docast/commit/cee05f50cd1039f701f8e7a0fcaf54ffff5f0eea)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.18 to 6.0.0-alpha.19 ([#262](https://github.com/flex-development/docast/issues/262))
- [[`0813dcd`](https://github.com/flex-development/docast/commit/0813dcdf9c462d31fff6128f5058b75d6877d087)] **deps:** Bump @flex-development/tutils from 6.0.0-alpha.19 to 6.0.0-alpha.20 ([#265](https://github.com/flex-development/docast/issues/265))

### :robot: Continuous Integration

- [[`dfd7f33`](https://github.com/flex-development/docast/commit/dfd7f33ff81d69cd42ad4fca24ab5077145436a5)] **deps:** Bump actions/cache from 3.3.1 to 3.3.2 ([#286](https://github.com/flex-development/docast/issues/286))
- [[`dbddbf1`](https://github.com/flex-development/docast/commit/dbddbf15de1f4f7bc3c946584af08fb87cb18eb7)] **deps:** Bump actions/cache from 3.3.2 to 4.0.0 ([#332](https://github.com/flex-development/docast/issues/332))
- [[`b4cd2a2`](https://github.com/flex-development/docast/commit/b4cd2a24242083eabc702ef828769622533e8627)] **deps:** Bump actions/checkout from 3.5.3 to 3.6.0 ([#277](https://github.com/flex-development/docast/issues/277))
- [[`5a504bb`](https://github.com/flex-development/docast/commit/5a504bb819bbb25c66c98df124c976b1e1d73c9f)] **deps:** Bump actions/checkout from 3.6.0 to 4.0.0 ([#284](https://github.com/flex-development/docast/issues/284))
- [[`cf79cc2`](https://github.com/flex-development/docast/commit/cf79cc2cc31b553c8849c022ac09fc502785269e)] **deps:** Bump actions/checkout from 4.0.0 to 4.1.0 ([#302](https://github.com/flex-development/docast/issues/302))
- [[`4360347`](https://github.com/flex-development/docast/commit/436034727810f30ba699143b94cf08ca34c1d1d1)] **deps:** Bump actions/checkout from 4.1.0 to 4.1.1 ([#306](https://github.com/flex-development/docast/issues/306))
- [[`94cc2d1`](https://github.com/flex-development/docast/commit/94cc2d12a0c50f4fb074d0d7f9d07497023896f8)] **deps:** Bump actions/create-github-app-token from 1.6.0 to 1.7.0 ([#331](https://github.com/flex-development/docast/issues/331))
- [[`7389f7d`](https://github.com/flex-development/docast/commit/7389f7d8018de67cadb6b2cedfb5a4149f6100ae)] **deps:** Bump actions/create-github-app-token from 1.7.0 to 1.8.0 ([#336](https://github.com/flex-development/docast/issues/336))
- [[`f8b1eb6`](https://github.com/flex-development/docast/commit/f8b1eb63da0b4c46a02f1d13dec04b7e4082b6a2)] **deps:** Bump actions/setup-node from 3.7.0 to 3.8.0 ([#266](https://github.com/flex-development/docast/issues/266))
- [[`7f49318`](https://github.com/flex-development/docast/commit/7f49318639558921f659a9c13f201d41341fa1f2)] **deps:** Bump actions/setup-node from 3.8.0 to 3.8.1 ([#273](https://github.com/flex-development/docast/issues/273))
- [[`30402f7`](https://github.com/flex-development/docast/commit/30402f7309d789078089e4e79658a06b7ef8838e)] **deps:** Bump actions/setup-node from 3.8.1 to 4.0.2 ([#329](https://github.com/flex-development/docast/issues/329))
- [[`7c24251`](https://github.com/flex-development/docast/commit/7c242518abf6150f48a802f1024ab33f2c33761a)] **deps:** Bump actions/upload-artifact from 3.1.2 to 3.1.3 ([#285](https://github.com/flex-development/docast/issues/285))
- [[`0965012`](https://github.com/flex-development/docast/commit/0965012b9ac467159c53f6d46b9d89757ea1ff16)] **deps:** Bump actions/upload-artifact from 3.1.3 to 4.3.1 ([#325](https://github.com/flex-development/docast/issues/325))
- [[`b064050`](https://github.com/flex-development/docast/commit/b06405090d91969182f00aa765383c36f3bf0fa9)] **deps:** Bump andstor/file-existence-action from 2.0.0 to 3.0.0 ([#337](https://github.com/flex-development/docast/issues/337))
- [[`33607cb`](https://github.com/flex-development/docast/commit/33607cb7173b6886a56e62f6e723affd080367da)] **deps:** Bump crazy-max/ghaction-import-gpg from 5.3.0 to 5.4.0 ([#283](https://github.com/flex-development/docast/issues/283))
- [[`614c5da`](https://github.com/flex-development/docast/commit/614c5daf754471b7534ffa62fa999e0318c04320)] **deps:** Bump crazy-max/ghaction-import-gpg from 5.4.0 to 6.0.0 ([#290](https://github.com/flex-development/docast/issues/290))
- [[`3236df4`](https://github.com/flex-development/docast/commit/3236df49b05260b19502b2cca7d6bce78120dcdb)] **deps:** Bump crazy-max/ghaction-import-gpg from 6.0.0 to 6.1.0 ([#315](https://github.com/flex-development/docast/issues/315))
- [[`d2dfb92`](https://github.com/flex-development/docast/commit/d2dfb9214b7776fc67c347619069289c965884c8)] **deps:** Bump hmarr/debug-action from 2.1.0 to 3.0.0 ([#333](https://github.com/flex-development/docast/issues/333))
- [[`b7ce43a`](https://github.com/flex-development/docast/commit/b7ce43ac1a181a2c693150df591440fdda39bc8c)] **deps:** Bump kaisugi/action-regex-match from 1.0.0 to 1.0.1 ([#330](https://github.com/flex-development/docast/issues/330))

### :sparkles: Features

- [[`0e244ce`](https://github.com/flex-development/docast/commit/0e244ce6b8d02f160430403cd8b9fb86deaf7ea9)] **types:** `DocastNode`

### :house_with_garden: Housekeeping

- [[`0ba6dc6`](https://github.com/flex-development/docast/commit/0ba6dc6eb09983b835dbb968176f21360349c7a5)] update project architecture
- [[`f475f25`](https://github.com/flex-development/docast/commit/f475f251310ab3e7d7bb5d01bc3e4c96225c47a2)] **github:** add commit scope `chore`

### :mechanical_arm: Refactors

- [[`d2a9d2a`](https://github.com/flex-development/docast/commit/d2a9d2a584473375d143e29f51ce57d5c6293efa)] **content:** [`Description`] re-add `mdast.Paragraph`
- [[`4fdb553`](https://github.com/flex-development/docast/commit/4fdb553bfd74db7d3e698fbc25732086bb0900bd)] **content:** maps
- [[`47342d2`](https://github.com/flex-development/docast/commit/47342d22bc37918fa2220da94469e630df45464c)] **mixins:** remove `Tag#prefix`
- [[`cd14f96`](https://github.com/flex-development/docast/commit/cd14f9633ed0f0770901c4f87c5cf8bf41250fe4)] **nodes:** [`BlockTag`] define `children` as discriminate union
- [[`043d475`](https://github.com/flex-development/docast/commit/043d475a13bb617106c3ed7d80d69d515d690245)] **nodes:** camelcase node types
- [[`4bb7100`](https://github.com/flex-development/docast/commit/4bb71009f1d426da128c1496242c514e99132e3b)] **spec:** rewrite specification

## [1.0.0-alpha.13](https://github.com/flex-development/docast/compare/1.0.0-alpha.12...1.0.0-alpha.13) (2023-07-27)

### ⚠ BREAKING CHANGES

- **nvm:** require `>=16.20.0`

### :package: Build

- [[`5160615`](https://github.com/flex-development/docast/commit/5160615a0fdd8bc0179660a990675e39a348e99d)] **deps-dev:** Bump @commitlint/cli from 17.4.4 to 17.5.0 ([#74](https://github.com/flex-development/docast/issues/74))
- [[`9ff748c`](https://github.com/flex-development/docast/commit/9ff748c10299183118d667436330330e5ff50c35)] **deps-dev:** Bump @commitlint/cli from 17.5.0 to 17.5.1 ([#85](https://github.com/flex-development/docast/issues/85))
- [[`179401f`](https://github.com/flex-development/docast/commit/179401ff6dc26ae7b6c4b513f97ef44c9ea500f3)] **deps-dev:** Bump @commitlint/cli from 17.5.1 to 17.6.1 ([#121](https://github.com/flex-development/docast/issues/121))
- [[`34750bd`](https://github.com/flex-development/docast/commit/34750bdc27f2b088aad7447dd1dd247a379affed)] **deps-dev:** Bump @commitlint/cli from 17.6.1 to 17.6.3 ([#149](https://github.com/flex-development/docast/issues/149))
- [[`51d5da0`](https://github.com/flex-development/docast/commit/51d5da0e9e48efe520907d7c82cfa7e40c2b4846)] **deps-dev:** Bump @flex-development/esm-types from 1.0.0 to 2.0.0 ([#226](https://github.com/flex-development/docast/issues/226))
- [[`7dfcfaa`](https://github.com/flex-development/docast/commit/7dfcfaab6326411e87a32c6a6e85443ae73b914e)] **deps-dev:** Bump @graphql-eslint/eslint-plugin from 3.16.1 to 3.16.2 ([#75](https://github.com/flex-development/docast/issues/75))
- [[`63ad983`](https://github.com/flex-development/docast/commit/63ad98314095368906bdcd66bdff6fcb2f90d229)] **deps-dev:** Bump @graphql-eslint/eslint-plugin from 3.16.2 to 3.17.0 ([#82](https://github.com/flex-development/docast/issues/82))
- [[`9d0ee54`](https://github.com/flex-development/docast/commit/9d0ee546bb5b7af190b044b036401ebb199c6a70)] **deps-dev:** Bump @graphql-eslint/eslint-plugin from 3.17.0 to 3.18.0 ([#89](https://github.com/flex-development/docast/issues/89))
- [[`1eb9e94`](https://github.com/flex-development/docast/commit/1eb9e94c94701d9827da3faa2821902116f5022a)] **deps-dev:** Bump @graphql-eslint/eslint-plugin from 3.18.0 to 3.19.1 ([#187](https://github.com/flex-development/docast/issues/187))
- [[`d4ff078`](https://github.com/flex-development/docast/commit/d4ff078bf886e4a5e3d7af96901faf3c451e2f92)] **deps-dev:** bump @types/unist from 2.0.6 to 3.0.0
- [[`427fb01`](https://github.com/flex-development/docast/commit/427fb01cbe6a1d05d1ef3764c95bd7191e261454)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.54.0 to 5.54.1 ([#29](https://github.com/flex-development/docast/issues/29))
- [[`54ab884`](https://github.com/flex-development/docast/commit/54ab88462530b6f8e44c375203619ab4a37f6007)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.54.1 to 5.55.0 ([#46](https://github.com/flex-development/docast/issues/46))
- [[`df24464`](https://github.com/flex-development/docast/commit/df24464b93c2d965743700a5b378f41209ee6272)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.55.0 to 5.56.0 ([#64](https://github.com/flex-development/docast/issues/64))
- [[`1d40f9e`](https://github.com/flex-development/docast/commit/1d40f9e3792d57d5cc38fab7aea2b0961e8851e4)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.56.0 to 5.57.0 ([#84](https://github.com/flex-development/docast/issues/84))
- [[`e273e6f`](https://github.com/flex-development/docast/commit/e273e6fe03c43c108354020632884367a2fb8f09)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.58.0 to 5.59.0 ([#125](https://github.com/flex-development/docast/issues/125))
- [[`203087f`](https://github.com/flex-development/docast/commit/203087f7f71595e0810e127f6d49bb1d37dc4bc1)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.59.0 to 5.59.1 ([#140](https://github.com/flex-development/docast/issues/140))
- [[`9774afc`](https://github.com/flex-development/docast/commit/9774afc9f26df59935b8720bc2b5783108626ea0)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.59.1 to 5.59.2 ([#144](https://github.com/flex-development/docast/issues/144))
- [[`7527b8f`](https://github.com/flex-development/docast/commit/7527b8f82d3a45a14c4e176c3c1be8768ba1cefb)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.59.2 to 5.59.5 ([#162](https://github.com/flex-development/docast/issues/162))
- [[`65667fb`](https://github.com/flex-development/docast/commit/65667fbbdefe0b40586d91f5a4ceea19c86eb6e5)] **deps-dev:** Bump @typescript-eslint/eslint-plugin from 5.59.5 to 5.59.6 ([#172](https://github.com/flex-development/docast/issues/172))
- [[`02bd223`](https://github.com/flex-development/docast/commit/02bd2239d0c1e5afbb46b7e8ba6e4ed6a8766c4b)] **deps-dev:** Bump @typescript-eslint/parser from 5.54.0 to 5.54.1 ([#31](https://github.com/flex-development/docast/issues/31))
- [[`268457e`](https://github.com/flex-development/docast/commit/268457e3a834ca2e7481b2da29d49369685861d0)] **deps-dev:** Bump @typescript-eslint/parser from 5.54.1 to 5.55.0 ([#49](https://github.com/flex-development/docast/issues/49))
- [[`a9bb8cd`](https://github.com/flex-development/docast/commit/a9bb8cd71bdc23a3190f8e260df6eeeb1dc0a62e)] **deps-dev:** Bump @typescript-eslint/parser from 5.55.0 to 5.56.0 ([#68](https://github.com/flex-development/docast/issues/68))
- [[`2d91cc1`](https://github.com/flex-development/docast/commit/2d91cc1374ffd1bfa2b2eb2ed5af3b4bc46720b5)] **deps-dev:** Bump @typescript-eslint/parser from 5.56.0 to 5.57.0 ([#87](https://github.com/flex-development/docast/issues/87))
- [[`edb2e03`](https://github.com/flex-development/docast/commit/edb2e038d996e7e62be596b65cc564f3cdbbd215)] **deps-dev:** Bump @typescript-eslint/parser from 5.58.0 to 5.59.0 ([#127](https://github.com/flex-development/docast/issues/127))
- [[`93db41b`](https://github.com/flex-development/docast/commit/93db41bdfdc7f31086fafa37e399aae45d83fe1f)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.0 to 5.59.1 ([#138](https://github.com/flex-development/docast/issues/138))
- [[`07398c1`](https://github.com/flex-development/docast/commit/07398c15c1840ce04bb42bd5484585903efab3d9)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.1 to 5.59.2 ([#143](https://github.com/flex-development/docast/issues/143))
- [[`e41eacc`](https://github.com/flex-development/docast/commit/e41eacccbf8ef3efa0b8723551b762b31a9bdcce)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.2 to 5.59.5 ([#161](https://github.com/flex-development/docast/issues/161))
- [[`1d3be84`](https://github.com/flex-development/docast/commit/1d3be848c159a5f6623734b1c662a6c90fda1c2d)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.5 to 5.59.6 ([#169](https://github.com/flex-development/docast/issues/169))
- [[`53af57f`](https://github.com/flex-development/docast/commit/53af57fd4fcee9480323327c8cec842a77d1db64)] **deps-dev:** Bump @typescript-eslint/parser from 5.59.6 to 5.59.8 ([#186](https://github.com/flex-development/docast/issues/186))
- [[`30ff3d3`](https://github.com/flex-development/docast/commit/30ff3d34cdaf222981bbde458c5c556466e1add1)] **deps-dev:** Bump @vitest/coverage-c8 from 0.29.2 to 0.29.3 ([#53](https://github.com/flex-development/docast/issues/53))
- [[`0b9244a`](https://github.com/flex-development/docast/commit/0b9244a9d71cab0d4514b88651a9e572892f054e)] **deps-dev:** Bump @vitest/coverage-c8 from 0.29.3 to 0.29.7 ([#66](https://github.com/flex-development/docast/issues/66))
- [[`9cf4ac9`](https://github.com/flex-development/docast/commit/9cf4ac91bcd9f7fcad16b484163d9e41f6f4d738)] **deps-dev:** Bump @vitest/coverage-c8 from 0.29.7 to 0.29.8 ([#93](https://github.com/flex-development/docast/issues/93))
- [[`10d6043`](https://github.com/flex-development/docast/commit/10d60432d3930a47ccb759909042e32588ce8e76)] **deps-dev:** Bump @vitest/coverage-c8 from 0.30.0 to 0.30.1 ([#117](https://github.com/flex-development/docast/issues/117))
- [[`51012a5`](https://github.com/flex-development/docast/commit/51012a548a88636aa977191c01de92e261d917d7)] **deps-dev:** Bump @vitest/coverage-c8 from 0.30.1 to 0.31.0 ([#147](https://github.com/flex-development/docast/issues/147))
- [[`bbe9197`](https://github.com/flex-development/docast/commit/bbe91970cec8b9b0eaff0d86a747069730b0e155)] **deps-dev:** Bump @vitest/coverage-c8 from 0.31.0 to 0.31.1 ([#175](https://github.com/flex-development/docast/issues/175))
- [[`7b1e6e5`](https://github.com/flex-development/docast/commit/7b1e6e5d6c2718414049f6fa2af5480410da81b0)] **deps-dev:** Bump @vitest/ui from 0.29.2 to 0.29.3 ([#51](https://github.com/flex-development/docast/issues/51))
- [[`9cb7431`](https://github.com/flex-development/docast/commit/9cb7431fd0422797dd6c369274214307f4029969)] **deps-dev:** Bump @vitest/ui from 0.29.3 to 0.29.7 ([#67](https://github.com/flex-development/docast/issues/67))
- [[`ecae190`](https://github.com/flex-development/docast/commit/ecae190937d69689ee8886eceb106e5a51813980)] **deps-dev:** Bump @vitest/ui from 0.29.7 to 0.29.8 ([#92](https://github.com/flex-development/docast/issues/92))
- [[`2a99a74`](https://github.com/flex-development/docast/commit/2a99a7482bca7fb2f3224ff6d4d0210da94a7fd5)] **deps-dev:** Bump @vitest/ui from 0.30.0 to 0.30.1 ([#116](https://github.com/flex-development/docast/issues/116))
- [[`e20635b`](https://github.com/flex-development/docast/commit/e20635b9170ae33cdc82d81fc17ab860e57bf1a9)] **deps-dev:** Bump @vitest/ui from 0.30.1 to 0.31.0 ([#148](https://github.com/flex-development/docast/issues/148))
- [[`98bcff5`](https://github.com/flex-development/docast/commit/98bcff574c47c1ff8eeea2ae53c9c16880a78b3b)] **deps-dev:** Bump @vitest/ui from 0.31.0 to 0.31.1 ([#176](https://github.com/flex-development/docast/issues/176))
- [[`812541f`](https://github.com/flex-development/docast/commit/812541f0d42a5365bc351ad9390b6e648f8a717d)] **deps-dev:** Bump cspell from 6.27.0 to 6.28.0 ([#24](https://github.com/flex-development/docast/issues/24))
- [[`e444187`](https://github.com/flex-development/docast/commit/e444187f1afdd71400bbcce9f3ebc326120d607a)] **deps-dev:** Bump cspell from 6.28.0 to 6.29.3 ([#45](https://github.com/flex-development/docast/issues/45))
- [[`bc6372c`](https://github.com/flex-development/docast/commit/bc6372c444f9c12881fe1c9d8377a34d4d467652)] **deps-dev:** Bump cspell from 6.29.3 to 6.30.0 ([#59](https://github.com/flex-development/docast/issues/59))
- [[`7aec6fb`](https://github.com/flex-development/docast/commit/7aec6fba1e9d7243873ea718a86738cc7010f1e1)] **deps-dev:** Bump cspell from 6.30.0 to 6.30.2 ([#63](https://github.com/flex-development/docast/issues/63))
- [[`c104aa6`](https://github.com/flex-development/docast/commit/c104aa6e5c0b480b7bf52c51f320a04ee82fe1b9)] **deps-dev:** Bump cspell from 6.30.2 to 6.31.1 ([#80](https://github.com/flex-development/docast/issues/80))
- [[`4d22e76`](https://github.com/flex-development/docast/commit/4d22e768971c2832afe37e6e30a4638001b0a2a7)] **deps-dev:** Bump esbuild from 0.17.10 to 0.17.11 ([#27](https://github.com/flex-development/docast/issues/27))
- [[`ca220a8`](https://github.com/flex-development/docast/commit/ca220a8b383d80568efd599577123484b80ee666)] **deps-dev:** Bump esbuild from 0.17.11 to 0.17.12 ([#57](https://github.com/flex-development/docast/issues/57))
- [[`0c80595`](https://github.com/flex-development/docast/commit/0c8059541505e254c2256435eb842ae15806dd0c)] **deps-dev:** Bump esbuild from 0.17.12 to 0.17.14 ([#81](https://github.com/flex-development/docast/issues/81))
- [[`9ea211e`](https://github.com/flex-development/docast/commit/9ea211e89bb64dfaf930987e4242bec1ad46d9e9)] **deps-dev:** Bump esbuild from 0.17.14 to 0.17.15 ([#97](https://github.com/flex-development/docast/issues/97))
- [[`228d60e`](https://github.com/flex-development/docast/commit/228d60ed9b4cc234d53809bad61e27ab30c5b58c)] **deps-dev:** Bump esbuild from 0.17.16 to 0.17.17 ([#122](https://github.com/flex-development/docast/issues/122))
- [[`092ff2a`](https://github.com/flex-development/docast/commit/092ff2ad4a08ba2bfd47206e4e7eb26710d9ded4)] **deps-dev:** Bump esbuild from 0.17.17 to 0.17.18 ([#134](https://github.com/flex-development/docast/issues/134))
- [[`61fa81a`](https://github.com/flex-development/docast/commit/61fa81a39e9f607860a4574f24d657e371d5a9af)] **deps-dev:** Bump esbuild from 0.17.18 to 0.17.19 ([#167](https://github.com/flex-development/docast/issues/167))
- [[`462057f`](https://github.com/flex-development/docast/commit/462057f5f5aaa3b58f550df92be0757793660fd6)] **deps-dev:** Bump eslint from 8.35.0 to 8.36.0 ([#40](https://github.com/flex-development/docast/issues/40))
- [[`6ec0b93`](https://github.com/flex-development/docast/commit/6ec0b930bd74384104bfce4cb40f465712566028)] **deps-dev:** Bump eslint from 8.36.0 to 8.37.0 ([#90](https://github.com/flex-development/docast/issues/90))
- [[`77f16c6`](https://github.com/flex-development/docast/commit/77f16c6b7dd8c293f498b2c576ce61d4a7bafb82)] **deps-dev:** Bump eslint from 8.38.0 to 8.39.0 ([#136](https://github.com/flex-development/docast/issues/136))
- [[`89376f2`](https://github.com/flex-development/docast/commit/89376f23c9a398a21b0f7301111572c50b4366f2)] **deps-dev:** Bump eslint-config-prettier from 8.6.0 to 8.7.0 ([#25](https://github.com/flex-development/docast/issues/25))
- [[`9fe2857`](https://github.com/flex-development/docast/commit/9fe2857f5ecfb21a1c505de5b26b7c9646e88b61)] **deps-dev:** Bump eslint-config-prettier from 8.7.0 to 8.8.0 ([#71](https://github.com/flex-development/docast/issues/71))
- [[`9caabe2`](https://github.com/flex-development/docast/commit/9caabe279a3e0adabb01f850588235cc89ebb1ab)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.0.1 to 40.0.2 ([#44](https://github.com/flex-development/docast/issues/44))
- [[`a26cdb9`](https://github.com/flex-development/docast/commit/a26cdb97b00938499d23a5d30bb13636cbc0def8)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.0.2 to 40.0.3 ([#54](https://github.com/flex-development/docast/issues/54))
- [[`ff731a8`](https://github.com/flex-development/docast/commit/ff731a8138522a96ba623d587df9f757b549caac)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.0.3 to 40.1.0 ([#60](https://github.com/flex-development/docast/issues/60))
- [[`0ac4ac9`](https://github.com/flex-development/docast/commit/0ac4ac9b234312d047c7e3e10628a6aa499644cf)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.1.0 to 40.1.1 ([#96](https://github.com/flex-development/docast/issues/96))
- [[`3a7c989`](https://github.com/flex-development/docast/commit/3a7c989d32142dd58590eb9e9c52ce699f78e64f)] **deps-dev:** Bump eslint-plugin-jsdoc from 40.1.2 to 40.3.0 ([#112](https://github.com/flex-development/docast/issues/112))
- [[`20cb124`](https://github.com/flex-development/docast/commit/20cb124fb4e1bf77a6debeb5302324899e9ac699)] **deps-dev:** Bump eslint-plugin-jsonc from 2.6.0 to 2.7.0 ([#58](https://github.com/flex-development/docast/issues/58))
- [[`445f908`](https://github.com/flex-development/docast/commit/445f90814d1cc13a5fad62fc3686c0dbf38a72fe)] **deps-dev:** Bump eslint-plugin-jsonc from 2.7.0 to 2.8.0 ([#166](https://github.com/flex-development/docast/issues/166))
- [[`fd21ca8`](https://github.com/flex-development/docast/commit/fd21ca82b5a2773ddf1118d232f70bb51ece3cf8)] **deps-dev:** Bump eslint-plugin-markdownlint from 0.4.0 to 0.4.1 ([#32](https://github.com/flex-development/docast/issues/32))
- [[`2880780`](https://github.com/flex-development/docast/commit/28807800d7783ab02c7d9b444958d8605c80b120)] **deps-dev:** Bump eslint-plugin-yml from 1.5.0 to 1.7.0 ([#156](https://github.com/flex-development/docast/issues/156))
- [[`f7c20f2`](https://github.com/flex-development/docast/commit/f7c20f29aede30316aadf9b4f09a4107eb06b4bf)] **deps-dev:** Bump graphql-config from 4.4.1 to 4.5.0 ([#28](https://github.com/flex-development/docast/issues/28))
- [[`8fa04e4`](https://github.com/flex-development/docast/commit/8fa04e4c43559a2c7fa42661c73e33a1bbb22537)] **deps-dev:** Bump jsonc-eslint-parser from 2.1.0 to 2.2.0 ([#34](https://github.com/flex-development/docast/issues/34))
- [[`aca973e`](https://github.com/flex-development/docast/commit/aca973e14eb544a2cd561924676dbde8daf22dad)] **deps-dev:** Bump jsonc-eslint-parser from 2.2.0 to 2.3.0 ([#163](https://github.com/flex-development/docast/issues/163))
- [[`6960317`](https://github.com/flex-development/docast/commit/696031707f726a45514ca5798b25f89b372dbf25)] **deps-dev:** Bump lint-staged from 13.1.2 to 13.2.0 ([#42](https://github.com/flex-development/docast/issues/42))
- [[`8cc5ffb`](https://github.com/flex-development/docast/commit/8cc5ffb64bee1d6827f52d0d41752d5d6d50d52b)] **deps-dev:** Bump lint-staged from 13.2.1 to 13.2.2 ([#141](https://github.com/flex-development/docast/issues/141))
- [[`2904412`](https://github.com/flex-development/docast/commit/290441275eeefea1fe535b1a00aba61cff6ace35)] **deps-dev:** Bump prettier from 2.8.4 to 2.8.5 ([#61](https://github.com/flex-development/docast/issues/61))
- [[`6d934da`](https://github.com/flex-development/docast/commit/6d934dae120e1db023e775c655104e00cc4ec06a)] **deps-dev:** Bump prettier from 2.8.5 to 2.8.6 ([#69](https://github.com/flex-development/docast/issues/69))
- [[`96dd7c3`](https://github.com/flex-development/docast/commit/96dd7c38945c901e71e5f98373815b9fd3d5b963)] **deps-dev:** Bump prettier from 2.8.6 to 2.8.7 ([#78](https://github.com/flex-development/docast/issues/78))
- [[`d79ce3f`](https://github.com/flex-development/docast/commit/d79ce3f2af12341db27c15ffcd42a7e5cbca224c)] **deps-dev:** Bump prettier from 2.8.7 to 2.8.8 ([#135](https://github.com/flex-development/docast/issues/135))
- [[`b35cb5b`](https://github.com/flex-development/docast/commit/b35cb5babf590fbb653db3e471fa142745983b4b)] **deps-dev:** Bump semver from 7.3.8 to 7.4.0 ([#113](https://github.com/flex-development/docast/issues/113))
- [[`5239178`](https://github.com/flex-development/docast/commit/5239178b90f52a98fd531b839c30bd0912aa5dbb)] **deps-dev:** Bump semver from 7.4.0 to 7.5.0 ([#128](https://github.com/flex-development/docast/issues/128))
- [[`425c902`](https://github.com/flex-development/docast/commit/425c902e05afd9576d96f64e2bcc7137dd587b55)] **deps-dev:** Bump semver from 7.5.0 to 7.5.1 ([#168](https://github.com/flex-development/docast/issues/168))
- [[`84b337a`](https://github.com/flex-development/docast/commit/84b337aa06e106f8c96341407c465ccb5afea38e)] **deps-dev:** Bump semver from 7.5.1 to 7.5.2 ([#202](https://github.com/flex-development/docast/issues/202))
- [[`5adb82a`](https://github.com/flex-development/docast/commit/5adb82af05e959c4071e12bfeb91ebfcee6b11cd)] **deps-dev:** Bump the commitlint group with 1 update ([#224](https://github.com/flex-development/docast/issues/224))
- [[`8c46736`](https://github.com/flex-development/docast/commit/8c4673601019d229ce96d468b828b234411f6bfb)] **deps-dev:** Bump the conventional-changelog group with 5 updates ([#225](https://github.com/flex-development/docast/issues/225))
- [[`594ca13`](https://github.com/flex-development/docast/commit/594ca13450100cb244b6d31fc5f6d1e37cfb191c)] **deps-dev:** Bump vite from 4.1.4 to 4.2.0 ([#55](https://github.com/flex-development/docast/issues/55))
- [[`b47b37c`](https://github.com/flex-development/docast/commit/b47b37cf4b19ec816c8afed317dafc927c8609c0)] **deps-dev:** Bump vite from 4.2.0 to 4.2.1 ([#72](https://github.com/flex-development/docast/issues/72))
- [[`35482e6`](https://github.com/flex-development/docast/commit/35482e6ecc56e714f90141b4480377891a3293a5)] **deps-dev:** Bump vite from 4.2.1 to 4.2.2 ([#129](https://github.com/flex-development/docast/issues/129))
- [[`7a03cf8`](https://github.com/flex-development/docast/commit/7a03cf808fb043f7527501d9b8846acc15486b34)] **deps-dev:** Bump vite from 4.2.2 to 4.3.0 ([#131](https://github.com/flex-development/docast/issues/131))
- [[`f917c72`](https://github.com/flex-development/docast/commit/f917c72563075c2decd7fc23358a611c17429d8d)] **deps-dev:** Bump vite from 4.3.0 to 4.3.1 ([#132](https://github.com/flex-development/docast/issues/132))
- [[`5144bf1`](https://github.com/flex-development/docast/commit/5144bf15f493bd8d006f93c91f7f79b7580e35e1)] **deps-dev:** Bump vite from 4.3.1 to 4.3.2 ([#139](https://github.com/flex-development/docast/issues/139))
- [[`b9398b0`](https://github.com/flex-development/docast/commit/b9398b07c9693a9252b0c77e0adf250d6e6cafb7)] **deps-dev:** Bump vite from 4.3.2 to 4.3.4 ([#145](https://github.com/flex-development/docast/issues/145))
- [[`f6a4dc8`](https://github.com/flex-development/docast/commit/f6a4dc89685f2c00f77c385712442a10166a2add)] **deps-dev:** Bump vite from 4.3.4 to 4.3.5 ([#160](https://github.com/flex-development/docast/issues/160))
- [[`91a47cb`](https://github.com/flex-development/docast/commit/91a47cb6bd754af6076ef3c74f20ab47bab4a4f7)] **deps-dev:** Bump vite from 4.3.5 to 4.3.6 ([#171](https://github.com/flex-development/docast/issues/171))
- [[`8428e12`](https://github.com/flex-development/docast/commit/8428e124adff0961b57d957157cf450594c28366)] **deps-dev:** Bump vite from 4.3.6 to 4.3.7 ([#173](https://github.com/flex-development/docast/issues/173))
- [[`0c5baa0`](https://github.com/flex-development/docast/commit/0c5baa0b7301016afed4ced907e4607436ae5c14)] **deps-dev:** Bump vite from 4.3.7 to 4.3.8 ([#177](https://github.com/flex-development/docast/issues/177))
- [[`19df7aa`](https://github.com/flex-development/docast/commit/19df7aaeb6705dcb8e9d54bf72c8b2f9fe798738)] **deps-dev:** Bump vite from 4.3.8 to 4.3.9 ([#193](https://github.com/flex-development/docast/issues/193))
- [[`0274e3d`](https://github.com/flex-development/docast/commit/0274e3d663e352c1e2c60a42d15d80c7c9ab8e51)] **deps-dev:** Bump vite-tsconfig-paths from 4.0.5 to 4.0.7 ([#48](https://github.com/flex-development/docast/issues/48))
- [[`51d44c1`](https://github.com/flex-development/docast/commit/51d44c1a96d939947ddf3a2944430f38ee79efbb)] **deps-dev:** Bump vite-tsconfig-paths from 4.0.9 to 4.1.0 ([#111](https://github.com/flex-development/docast/issues/111))
- [[`af2acf1`](https://github.com/flex-development/docast/commit/af2acf1b7d0a41bb6d14aeaa451bcab138c0fe47)] **deps-dev:** Bump vite-tsconfig-paths from 4.1.0 to 4.2.0 ([#119](https://github.com/flex-development/docast/issues/119))
- [[`3bd29e6`](https://github.com/flex-development/docast/commit/3bd29e66fce22f8fa86ca39f96569344dbdb54d5)] **deps-dev:** Bump vitest from 0.29.2 to 0.29.3 ([#52](https://github.com/flex-development/docast/issues/52))
- [[`3a1e256`](https://github.com/flex-development/docast/commit/3a1e256579b0a58b1b2c1b66e1e510515ae9a0a9)] **deps-dev:** Bump vitest from 0.29.3 to 0.29.7 ([#70](https://github.com/flex-development/docast/issues/70))
- [[`a7d5cec`](https://github.com/flex-development/docast/commit/a7d5cec125605159fe0c5d88ad24febf66345f95)] **deps-dev:** Bump vitest from 0.29.7 to 0.29.8 ([#91](https://github.com/flex-development/docast/issues/91))
- [[`49310fc`](https://github.com/flex-development/docast/commit/49310fc88ac347104c825cfae9af78eaf402c77a)] **deps-dev:** Bump vitest from 0.30.0 to 0.30.1 ([#114](https://github.com/flex-development/docast/issues/114))
- [[`0eec2cd`](https://github.com/flex-development/docast/commit/0eec2cdf821e04311d856f86405ad7fa324c1029)] **deps-dev:** Bump vitest from 0.30.1 to 0.31.0 ([#146](https://github.com/flex-development/docast/issues/146))
- [[`4040e9a`](https://github.com/flex-development/docast/commit/4040e9a2dc03d9c5c9204cfad4b822a3b8ae5ca8)] **deps-dev:** Bump vitest from 0.31.0 to 0.31.1 ([#174](https://github.com/flex-development/docast/issues/174))
- [[`68e5dcb`](https://github.com/flex-development/docast/commit/68e5dcb0453ad13c15977f78168c44cc93cdd730)] **deps-dev:** Bump yaml-eslint-parser from 1.1.0 to 1.2.0 ([#36](https://github.com/flex-development/docast/issues/36))
- [[`b3dab21`](https://github.com/flex-development/docast/commit/b3dab21cb0eb8a404b3a7e2f25dbb05264a7ef21)] **deps-dev:** Bump yaml-eslint-parser from 1.2.0 to 1.2.2 ([#158](https://github.com/flex-development/docast/issues/158))
- [[`01a8486`](https://github.com/flex-development/docast/commit/01a848615f538c951a8bb8553afd2ad3445d8448)] **deps:** bump @flex-development/tutils from 6.0.0-alpha.10 to 6.0.0-alpha.12
- [[`89711c5`](https://github.com/flex-development/docast/commit/89711c5b92eb1674a6a5e79b8e51001beebcdfa1)] **nvm:** require `>=16.20.0`

### :robot: Continuous Integration

- [[`8c59067`](https://github.com/flex-development/docast/commit/8c59067aab1ca679e398bcf96a18629755c242ed)] [[@dependabot](https://github.com/dependabot)] configure grouped version updates
- [[`fc65091`](https://github.com/flex-development/docast/commit/fc65091be38086742b0b8d10ec95e34b436f86a4)] **deps:** Bump actions/add-to-project from 0.4.1 to 0.5.0 ([#99](https://github.com/flex-development/docast/issues/99))
- [[`dfb44cc`](https://github.com/flex-development/docast/commit/dfb44cc3cc06ff410440f71b4efe648cca8cb114)] **deps:** Bump actions/cache from 3.2.6 to 3.3.0 ([#37](https://github.com/flex-development/docast/issues/37))
- [[`4c6fa84`](https://github.com/flex-development/docast/commit/4c6fa8411cd9ad1cf7563b5bf2a75629bff5238e)] **deps:** Bump actions/cache from 3.3.0 to 3.3.1 ([#41](https://github.com/flex-development/docast/issues/41))
- [[`2aefedf`](https://github.com/flex-development/docast/commit/2aefedf4cb7f7a05d021586d2fe06ac05452a86d)] **deps:** Bump actions/checkout from 3.3.0 to 3.5.0 ([#77](https://github.com/flex-development/docast/issues/77))
- [[`387f7fe`](https://github.com/flex-development/docast/commit/387f7fec9eaa49ad4aecf9ea5273472ce688ac85)] **deps:** Bump actions/checkout from 3.5.0 to 3.5.1 ([#118](https://github.com/flex-development/docast/issues/118))
- [[`dfc41ce`](https://github.com/flex-development/docast/commit/dfc41ce0610f3caeefe82c37b0275959f69cff3a)] **deps:** Bump actions/checkout from 3.5.1 to 3.5.2 ([#120](https://github.com/flex-development/docast/issues/120))
- [[`7272bc0`](https://github.com/flex-development/docast/commit/7272bc0aaebe143049c92d7efc1aeaa40a4485b5)] **deps:** Bump actions/checkout from 3.5.2 to 3.5.3 ([#198](https://github.com/flex-development/docast/issues/198))
- [[`2895feb`](https://github.com/flex-development/docast/commit/2895feb8d75fa29f57c1644e4b6ebe30bae15c65)] **deps:** Bump actions/github-script from 6.4.0 to 6.4.1 ([#106](https://github.com/flex-development/docast/issues/106))
- [[`6aae779`](https://github.com/flex-development/docast/commit/6aae7793ee0eb94715b178199722f012196dc3a9)] **deps:** Bump actions/setup-node from 3.6.0 to 3.7.0 ([#210](https://github.com/flex-development/docast/issues/210))
- [[`20a40ae`](https://github.com/flex-development/docast/commit/20a40ae9edfba8386ef7a07e96f754dc0e3ca97b)] **deps:** Bump crazy-max/ghaction-import-gpg from 5.2.0 to 5.3.0 ([#150](https://github.com/flex-development/docast/issues/150))
- [[`cb43550`](https://github.com/flex-development/docast/commit/cb4355048c1a80688356bd35f2d3c2c5713f4f96)] **deps:** Bump dependabot/fetch-metadata from 1.3.6 to 1.4.0 ([#124](https://github.com/flex-development/docast/issues/124))
- [[`aeb5e40`](https://github.com/flex-development/docast/commit/aeb5e40a5368ce6cdb289209d8675f4d9cd7c333)] **deps:** Bump dependabot/fetch-metadata from 1.4.0 to 1.5.0 ([#179](https://github.com/flex-development/docast/issues/179))
- [[`bf2b3b8`](https://github.com/flex-development/docast/commit/bf2b3b8b100a693f8224d366e5c6015f540eb916)] **deps:** Bump dependabot/fetch-metadata from 1.5.0 to 1.5.1 ([#182](https://github.com/flex-development/docast/issues/182))
- [[`130280f`](https://github.com/flex-development/docast/commit/130280f9152af3c97e9c039d7230498fc6405495)] **deps:** Bump dependabot/fetch-metadata from 1.5.1 to 1.6.0 ([#204](https://github.com/flex-development/docast/issues/204))
- [[`e8a17e0`](https://github.com/flex-development/docast/commit/e8a17e054aff1f3385a45d05df73a008e27082bd)] **deps:** Bump dessant/lock-threads from 4.0.0 to 4.0.1 ([#199](https://github.com/flex-development/docast/issues/199))
- [[`97caa16`](https://github.com/flex-development/docast/commit/97caa167bea22b4a801a494caf35e2723e13fd5c)] **deps:** Bump octokit/graphql-action from 2.2.23 to 2.2.24 ([#108](https://github.com/flex-development/docast/issues/108))
- [[`3245ee1`](https://github.com/flex-development/docast/commit/3245ee1159d342a58fec4a80371aacb75d1a9421)] **deps:** Bump octokit/graphql-action from 2.2.24 to 2.2.25 ([#215](https://github.com/flex-development/docast/issues/215))
- [[`7d0c985`](https://github.com/flex-development/docast/commit/7d0c985d8f895db78f4884782717356560729c94)] **workflows:** [`approve-pr`] remove `dependabot-metadata` condition
- [[`da16718`](https://github.com/flex-development/docast/commit/da1671842beaae859dda87d34e1b58afbfd2e3eb)] **workflows:** [`label-linked-issues`] set `GITHUB_TOKEN`
- [[`444ce43`](https://github.com/flex-development/docast/commit/444ce43fc7692b9eac162bcd0a3561211162b0ad)] **workflows:** add `cache-cleanup`
- [[`ccd5749`](https://github.com/flex-development/docast/commit/ccd574950a22f31bb0b655c3393cec9e06aced68)] **workflows:** add `infrastructure`

### :house_with_garden: Housekeeping

- [[`7850ef7`](https://github.com/flex-development/docast/commit/7850ef7f66f4c995ee7f0ecfee84fdb05506fb44)] analyze types distribution
- [[`4cdfca8`](https://github.com/flex-development/docast/commit/4cdfca8baba0a02ee76a122b0243de3e671c82b7)] sync config files
- [[`8825b97`](https://github.com/flex-development/docast/commit/8825b9787064722fced95a2abd7c78a34a29b7d6)] update dev and test environments

## [1.0.0-alpha.12](https://github.com/flex-development/docast/compare/1.0.0-alpha.11...1.0.0-alpha.12) (2023-03-04)

### :bug: Fixes

- [[`e0403e8`](https://github.com/flex-development/docast/commit/e0403e855267a7a23b7276c6b1a69674856d8573)] **interfaces:** [`Context`] `kind`

## [1.0.0-alpha.11](https://github.com/flex-development/docast/compare/1.0.0-alpha.10...1.0.0-alpha.11) (2023-03-03)

### :bug: Fixes

- [[`6a9fcae`](https://github.com/flex-development/docast/commit/6a9fcae5fb68affa120d7fd51fdd47b212ee5d22)] **interfaces:** [`Point`] ensure `offset` is a `number`

## [1.0.0-alpha.10](https://github.com/flex-development/docast/compare/1.0.0-alpha.9...1.0.0-alpha.10) (2023-03-03)

### :package: Build

- [[`74b7512`](https://github.com/flex-development/docast/commit/74b7512579d93d8455a92bf570b50e26514b1511)] **deps-dev:** Bump eslint-plugin-unicorn from 45.0.2 to 46.0.0 ([#20](https://github.com/flex-development/docast/issues/20))
- [[`17ec0c8`](https://github.com/flex-development/docast/commit/17ec0c80d4602f70b1cb305195cf38e904151c8b)] **deps:** add `@flex-development/tutils`

### :robot: Continuous Integration

- [[`d115aaa`](https://github.com/flex-development/docast/commit/d115aaab21ddf257e54a11ed87afae1e1a872e53)] [[@dependabot](https://github.com/dependabot)] configure private registry
- [[`ddd86e2`](https://github.com/flex-development/docast/commit/ddd86e2af3828cc9d08ad359f4f2d2c44dfb63f7)] **deps:** Bump actions/add-to-project from 0.3.0 to 0.4.0 ([#10](https://github.com/flex-development/docast/issues/10))
- [[`4e4c661`](https://github.com/flex-development/docast/commit/4e4c6615f500c2ae407ab39ef5031af0251b8808)] **deps:** Bump actions/add-to-project from 0.4.0 to 0.4.1 ([#18](https://github.com/flex-development/docast/issues/18))
- [[`5adbec7`](https://github.com/flex-development/docast/commit/5adbec715cd7c67eb99598d0b8a10933c07d9b46)] **deps:** Bump actions/checkout from 3.1.0 to 3.2.0 ([#13](https://github.com/flex-development/docast/issues/13))
- [[`eb77407`](https://github.com/flex-development/docast/commit/eb774074daaf4c8e6179353ad4eafdfcbbe6f2e7)] **deps:** Bump actions/checkout from 3.2.0 to 3.3.0 ([#15](https://github.com/flex-development/docast/issues/15))
- [[`d0cbcfa`](https://github.com/flex-development/docast/commit/d0cbcfa57d00028c25cb43d6b68bd387ed9927ce)] **deps:** Bump actions/github-script from 6.3.3 to 6.4.0 ([#17](https://github.com/flex-development/docast/issues/17))
- [[`b900852`](https://github.com/flex-development/docast/commit/b9008524350e84c9ebea053adea394d3b20a0517)] **deps:** Bump actions/setup-node from 3.5.1 to 3.6.0 ([#14](https://github.com/flex-development/docast/issues/14))
- [[`792079c`](https://github.com/flex-development/docast/commit/792079c5c1ccdf830b1a97de516f8de911723fad)] **deps:** Bump dependabot/fetch-metadata from 1.3.5 to 1.3.6 ([#16](https://github.com/flex-development/docast/issues/16))
- [[`1fc0a90`](https://github.com/flex-development/docast/commit/1fc0a90404b9f8ff21d494be4e6dac5ea721dbc2)] **deps:** Bump dessant/lock-threads from 3.0.0 to 4.0.0 ([#12](https://github.com/flex-development/docast/issues/12))
- [[`775ee49`](https://github.com/flex-development/docast/commit/775ee4906a1fb090118e2393d9a0bd82103f2d81)] **deps:** Bump flex-development/dist-tag-action from 1.1.1 to 1.1.2 ([#11](https://github.com/flex-development/docast/issues/11))
- [[`3e1eee8`](https://github.com/flex-development/docast/commit/3e1eee8a2b13df77c5e0282ddfe0fe3dbe8fceef)] **workflows:** [`add-to-project`] add items from repo admin account
- [[`2630af9`](https://github.com/flex-development/docast/commit/2630af98888a13b2af52e9ff82b2ccb7e356b1e5)] **workflows:** [`add-to-project`] run workflow when pr is synchronized
- [[`c42da43`](https://github.com/flex-development/docast/commit/c42da43322115ff49dca81d7795e813c0f74b1bb)] **workflows:** [`approve-pr`] refactor approval step conditional
- [[`704144b`](https://github.com/flex-development/docast/commit/704144bd7d52a46450898ac91b29330b7c61f4a4)] **workflows:** [`ci`] split `ci` job into multiple jobs
- [[`c3961db`](https://github.com/flex-development/docast/commit/c3961dbc19367142e60435abc468325f802fe793)] **workflows:** [`dependabot-auto`] sign lockfile fix commit
- [[`723580d`](https://github.com/flex-development/docast/commit/723580dbe7f6c983f66f98b996cf917e8e637943)] **workflows:** [`integrity`] update `pull_request` event activity types
- [[`b5fca66`](https://github.com/flex-development/docast/commit/b5fca66f93c8ce33302e795d2006be9666ddfea8)] **workflows:** [`release`] publish release from repo admin account
- [[`b17cfd3`](https://github.com/flex-development/docast/commit/b17cfd33bdecd4ec90f49f2e4ae7ce681258666c)] **workflows:** add `auto-merge`
- [[`c60f6b1`](https://github.com/flex-development/docast/commit/c60f6b14680a2f8bfba5ecb4b76956d7e41d63be)] **workflows:** add `typescript-canary`
- [[`2af1e4b`](https://github.com/flex-development/docast/commit/2af1e4b28acebef7103e8c8a84284cd14cf8587a)] **workflows:** use environment files

### :pencil: Documentation

- [[`68e404b`](https://github.com/flex-development/docast/commit/68e404bf698ee71b695135a2d23e10a9df83fd2f)] update overview formatting

### :sparkles: Features

- [[`f28274d`](https://github.com/flex-development/docast/commit/f28274ddfc0f07894959b6dfb9b737f4dec5d5f4)] **types:** `Child`
- [[`fa6d75b`](https://github.com/flex-development/docast/commit/fa6d75bb2879d2c84d59df694b24cb1885ae98db)] **types:** `ParentType`

### :bug: Fixes

- [[`b18b198`](https://github.com/flex-development/docast/commit/b18b198b49578c3649bcb285d4fd2312a7b2fff6)] **install:** [git] make `postinstall` script work with git install

### :house_with_garden: Housekeeping

- [[`bec49b3`](https://github.com/flex-development/docast/commit/bec49b3caf5608d70f66aa692deaa74832817885)] update config files
- [[`a4e63c0`](https://github.com/flex-development/docast/commit/a4e63c0affe338eb1a68208f936036ce836aa2c9)] **github:** add "package manager" dropdown to bug report template
- [[`9c010fe`](https://github.com/flex-development/docast/commit/9c010fe1d299eb509b68d36a0559d441d1b9a3cc)] **github:** add "typescript version" input to bug report template
- [[`3c86791`](https://github.com/flex-development/docast/commit/3c86791192ec79c61a8d977bd33dd0be366a3e44)] **github:** configure sponsor button
- [[`0dd9d60`](https://github.com/flex-development/docast/commit/0dd9d604d4f3f2017181d99304cfe3d42bf31c6f)] **github:** remove "tests" section from pull request template

### :white_check_mark: Testing

- [[`eaf2254`](https://github.com/flex-development/docast/commit/eaf2254b9add2474311edb3e60e7fbe2342892f1)] **ts:** add remaining type tests

## [1.0.0-alpha.9](https://github.com/flex-development/docast/compare/1.0.0-alpha.8...1.0.0-alpha.9) (2022-11-20)

### :sparkles: Features

- [[`0b76065`](https://github.com/flex-development/docast/commit/0b76065b4b29077aaea9ae2749ddb021e2fb10a4)] **nodes:** `BlockTag#text`
- [[`0558cd7`](https://github.com/flex-development/docast/commit/0558cd7df5bb52b56ec0f2c35886f65807346837)] **nodes:** `InlineTag#text`

## [1.0.0-alpha.8](https://github.com/flex-development/docast/compare/1.0.0-alpha.7...1.0.0-alpha.8) (2022-11-19)

### :package: Build

- [[`6a385b5`](https://github.com/flex-development/docast/commit/6a385b582941e7718142bfecc9be3dcf673c8b32)] **deps-dev:** bump typescript from 4.9.1-beta to 4.9.3

### :mechanical_arm: Refactors

- [[`7bbd227`](https://github.com/flex-development/docast/commit/7bbd227eb9e90e2e3630166733688afd7cbbec67)] remove `members` from comment context

## [1.0.0-alpha.7](https://github.com/flex-development/docast/compare/1.0.0-alpha.6...1.0.0-alpha.7) (2022-11-18)

### :sparkles: Features

- [[`f0feb9a`](https://github.com/flex-development/docast/commit/f0feb9ab2f157e5373c81eb819e28f885db4b8d4)] **enums:** `Kind.ACCESSOR`

### :mechanical_arm: Refactors

- [[`5d0d32a`](https://github.com/flex-development/docast/commit/5d0d32a24c43228aab0c52030c1d85f4fbd01c48)] **enums:** `Kind.CONST_ENUM` -> `Kind.ENUM_CONST`
- [[`f992cd1`](https://github.com/flex-development/docast/commit/f992cd14bf52630a34f52d3e4e3ae18fb7f2d725)] **enums:** `Kind.ENUM_MEMBER` -> `Kind.MEMBER`
- [[`179070b`](https://github.com/flex-development/docast/commit/179070b209b9e4112358407767ca99f14b466579)] **enums:** `Kind.METHOD_DECLARATION`, `Kind.METHOD_SIGNATURE` -> `Kind.METHOD`
- [[`bca6e37`](https://github.com/flex-development/docast/commit/bca6e3734a39311485dde66ae44ae0ed3533102c)] **enums:** `Kind.PROPERTY_DECLARATION`, `Kind.PROPERTY_SIGNATURE` -> `Kind.PROPERTY`

## [1.0.0-alpha.6](https://github.com/flex-development/docast/compare/1.0.0-alpha.5...1.0.0-alpha.6) (2022-11-18)

### :sparkles: Features

- [[`ef34041`](https://github.com/flex-development/docast/commit/ef3404175f762b0f6a51b63827e929dbfff70e16)] **enums:** `Kind.STATEMENT`

## [1.0.0-alpha.5](https://github.com/flex-development/docast/compare/1.0.0-alpha.4...1.0.0-alpha.5) (2022-11-18)

### :mechanical_arm: Refactors

- [[`49ddaa3`](https://github.com/flex-development/docast/commit/49ddaa3975618dbda6eec5fd2efbed6219afedad)] **enums:** `Kind.MODULE_DECLARATION` -> `Kind.MODULE`

## [1.0.0-alpha.4](https://github.com/flex-development/docast/compare/1.0.0-alpha.3...1.0.0-alpha.4) (2022-11-13)

### :bug: Fixes

- [[`14c75c2`](https://github.com/flex-development/docast/commit/14c75c2f3c3814e78b70a09c84333ae22807462b)] **enums:** typo in `Modifier.DECLARE` value

### :mechanical_arm: Refactors

- [[`5bbe9f3`](https://github.com/flex-development/docast/commit/5bbe9f3f266379047cda06cf9c1e37aef693a7f0)] remove `modifiers` from comment context

## [1.0.0-alpha.3](https://github.com/flex-development/docast/compare/1.0.0-alpha.2...1.0.0-alpha.3) (2022-11-13)

### :sparkles: Features

- [[`7b2fac1`](https://github.com/flex-development/docast/commit/7b2fac1ec94cecc90784914f7d58bdcbdf20ad70)] **interfaces:** `Point`

## [1.0.0-alpha.2](https://github.com/flex-development/docast/compare/1.0.0-alpha.1...1.0.0-alpha.2) (2022-11-09)

### :sparkles: Features

- [[`56636b5`](https://github.com/flex-development/docast/commit/56636b539d95d0dbe2f439caf076dd99d63c707c)] **enums:** `Kind`, `Modifier`

## 1.0.0-alpha.1 (2022-11-09)

### :robot: Continuous Integration

- [[`be268a6`](https://github.com/flex-development/docast/commit/be268a6e64251acab24f553c5099cd0746338405)] add [@dependabot](https://github.com/dependabot) config

### :pencil: Documentation

- [[`667ffa9`](https://github.com/flex-development/docast/commit/667ffa93bbf109176c5ecab839e5da4d3630a46b)] **spec:** add specification

### :sparkles: Features

- [[`b801fe8`](https://github.com/flex-development/docast/commit/b801fe8462e39c460c0de44fdef263b03ea7d0b4)] **ts:** implement specification in typescript













