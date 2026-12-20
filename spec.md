# 仕様書(app.js)
## サイト構造
``` mermaid
stateDiagram-v2
    HomePage --> 各システム一覧Page:項目からリンク
    各システム一覧Page --> HomePage:Homeへ戻る
    各システム一覧Page --> 各システム詳細表示:項目からリンク
    各システム詳細表示 --> 各システム一覧Page:一覧へ戻る
    各システム一覧Page --> 各システム削除画面:削除ボタン
    各システム削除画面 --> 各システム一覧Page:一覧へ戻る
    各システム一覧Page --> 編集画面:新規作成ボタン
    各システム削除画面 --> 詳細削除画面:項目からリンク
    各システム詳細表示 --> 編集画面:編集ボタン
    各システム詳細表示 --> 詳細削除画面:削除ボタン
    詳細削除画面 --> 各システム詳細表示:詳細ページへ戻る
    編集画面 --> 登録
    詳細削除画面 --> 登録
    登録 --> 各システム一覧Page
```

| Page名 | 説明 | URL 
| - | - | - |
| HomePage | 各一覧ページへ飛ぶためのページ．最初に入る． | / |
| 各システム一覧Page | 項目一覧と小さい説明が表形式で表示されているページ．<br> 項目名をクリックして各項目ごとのページに入れる． <br> ここがシステムごとの基盤ページ．| /{system n}
| 各システム詳細表示 | 各システムの項目別詳細ページ．項目の数だけ作る．<br>一覧ページでは表示されない項目も表示する． | /{system n}/{m}
| 各システム削除画面 | 項目一覧からどれを削除するのか決めるページ．<br>一覧ページから直接飛ぶ | /{system n}/delete
| 編集画面 | 各項目ごとにどう変更するページ．<br>追加時は，まっさらなページを作成し，編集画面で入力する形になる． | /{system n}/{m}/edit
| 詳細削除画面 | 項目別の削除画面．ここでの操作を持って削除とする． | /{system n}/{m}/delete
登録 | 更新内容を登録する | /{system n}/{m}/update

{system n}は各システムの名称を表す．
{m}もは連番を示す．
例えば，システム1のshipsであれば
`/ships/0`が一つ目の船の詳細を表示するページになる．また`/ships/0/delete`で，一つ目の船の削除ページとなる．
/は`home.ejs`ファイルを用いる．



## システム1（ships）
旧海軍・自衛隊の主要艦艇（独自の選定）を一覧表示するシステム．
あくまで選定に基準はなく，好みである．

### 表示するべき内容
 一覧Pageにおいて| |
| - | -
名前(name) | 船の名前
艦種(type) | 艦種．一般的なもの
級名(class) | 級名．要するに船の型の名前

これらを表形式で表示する．

詳細Pageにおいて | |
| - | - |
艦名(name) | 船の名前
艦種(type) | 艦種．一般的なもの
級名(class) | 級名
進水日(launched) | 進水した日
就役日(commisioned) | 完成した日
排水量(displacement) | 基本的には竣工時の基準排水量．
機関出力(shp) | 機関出力．馬力で表す．
特記事項(explanation) | 何か書くことがあったら．あるいは特筆するべき点があれば．説明等があれば．

### データ構造

艦艇の数が多いほか，特記事項が長文となる可能性があるため，JSONファイルは独立し，.jsファイルで`require()`を用いて呼び出すことにする．
JSONファイルの中身は以下のようになる

例として戦艦大和を挙げる
```
[...{name:"大和",type:"戦艦",class:"大和型",launched:"1940/8/8",commisioned:"1941/12/16",displacement:"64000t",shp:"150000shp",explanation:"言わずと知れた戦艦大和（略）"},...]
```
この大和の項目が3(0始まりにおいて)行目にある場合，戦艦大和について詳細表示するURLは`（前略）/ships/3`となる．
JSONファイルはweb_p_report内のpublicフォルダに置き，ships.jsonとする．

### HTTPメソッドによるデータの取得とejsファイルについて
ejsファイルはエンジンのデフォルトの仕様により，web_p_reportフォルダ内のviewsフォルダに格納する．
|URL|ejsファイル|
| - | - |
/ships | ships.ejs
/ships/{n} | ships_detail.ejs
/ships/delete | ships_delete.ejs
/ships/{n}/edit | ships_edit.ejs
/ships/{n}/delete | ships_detail_delete.ejs

それぞれapp.getを用いてJSONファイルの中身を参照しながら表示する．
また新規作成と登録はapp.postメソッドを用いる．（そのため，元のJSONファイルは書き変わらない）
ページの新規作成時は，app.postを用いてからのページを作り，そこを編集する形式とする．

### 詳細ページのレイアウト（例：大和）
```
大和の詳細

艦種 戦艦
級名 大和型
進水日 1940/8/8
就役日 1941/12/16
排水量 64000t
機関出力 150000shp

特記事項
言わずと知れた戦艦大和（略）

編集
一覧に戻る
```
という形式で，特記事項は表から独立させ文章として記述する．残りの項目はtableとして表示．「編集」と「一覧に戻る」はそれぞれ`/ships/3/edit`と`/ships`に遷移する．

## システム2(euros)
欧州国家一覧を表示するシステム．


### 表示するべき内容

一覧Pageにおいて| |
| - | -
名前(name) | 国名
地域(region) | 一般的に欧州のどこに属するか
首都(captal) | 一般的にどこが首都とされるか

これらを表形式で表示する．

詳細Pageにおいて | |
| - | - |
艦名(name) | 国名
地域(region) | 一般的に欧州のどこに属するか
首都(captal) | 一般的にどこが首都とされるか
国歌(anthem) | 一般的に国歌が何か．
EU加盟の可否(EU) | EUに属しているか否か．Y/Nで表記
通過(currency) | 自国通過．
公用語(language) | 一般的に何語が話されるか．
特記事項(explanation) | 特記事項があれば

### データ構造
国家が40を超えて非常に多いため，shipsと同様にJSONファイルは独立し，app.jsファイルで`require()`を用いて呼び出すことにする．
JSONファイルの中身は以下のようになる

例として連合王国（イギリスのこと）を挙げる
```
[...{"name":"連合王国","region":"西欧","captal":"London（ロンドン）","anthem":"God save the King（神よ国王陛下を護り給え）","EU":"N","currency":"UKポンド","language":"英語","explanation":"正式名称が長い．国歌がよく変わる国．非成文憲法国家の代表例（略）"},...]
```

この連合王国の項目が2(0始まり)行目にあるとき，URLは`中略/euros/2`にアクセスすると，連合王国の詳細表示が得られる．
JSONファイルはweb_p_report内のpublicフォルダに置き，euros.jsonとする．

### HTTPメソッドによるデータの取得とejsファイルについて
shipsと大きくは変わらない．
ejsファイルはエンジンのデフォルトの仕様により，web_p_reportフォルダ内のviewsフォルダに格納する．
|URL|ejsファイル|
| - | - |
/euros | euros.ejs
/euros/{n} | euros_detail.ejs
/euros/delete | euros_delete.ejs
/euros/{n}/edit | euros_edit.ejs
/euros/{n}/delete | euros_detail_delete.ejs

それぞれapp.getを用いてJSONファイルの中身を参照しながら表示する．
また新規作成と登録はapp.postメソッドを用いる．（そのため，元のJSONファイルは書き変わらない）
は書き変わらない）
ページの新規作成時は，app.postを用いてからのページを作り，そこを編集する形式とする．

### 詳細ページのレイアウト
shipsとほとんど同じである
```
連合王国の詳細

地域　西欧
首都　London(ロンドン)
国歌　God save the King(神よ国王陛下を護り給え)
EU加盟の可否   N
通過　UKポンド
公用語　英語

特記事項
正式名称が長い，国歌がよく変わる国．非成文憲法国家の代表例（略）

編集
一覧に戻る
```

## システム3(shinkansen)
全国新幹線鉄道整備法に基づく，計画された整備新幹線の一覧．
### 表示するべき内容
一覧ページ | |
| - | - |
名前(name) | 路線名
地方(region) | 主に何地方を経由するか
現況(situation) | 供用中・事業中・未着工・計画失効のいずれか

これらを表形式で表示する．

詳細ページ || 
| -| -|
名前(name) | 路線名
起点(sta_point) | 起点
終点(end_point) | 終点
地方(region) | 主に何地方を経由するか
主な経由地(way_point) | 主な経由地
現況(situation) | 現況

### データ構造
ships，eurosと同様にJSONファイルは独立し，app.jsファイルで`require()`を用いて呼び出すことにする．
JSONファイルの中身は以下のようになる

例として成田新幹線を挙げる
```
[...{"name":"成田新幹線","sta_point":"東京","end_point":"成田","region":"関東","way_point":"千葉ニュータウン","situation":"計画失効"},...]
```

この成田新幹線の項目が2行目(0始まり)にある場合，`中略/shinkansen/2`にアクセスすると詳細ページになる．JSONファイルはpublicフォルダ内に置き，shinkansen.jsonとする．

### HTTPメソッドによるデータの取得とejsファイルについて
ships，eurosと大きくは変わらない．
ejsファイルはエンジンのデフォルトの仕様により，web_p_reportフォルダ内のviewsフォルダに格納する．
|URL|ejsファイル|
| - | - |
/shinkansen | shinkansen.ejs
/shinkansen/{n} | shinkansen_detail.ejs
/shinkansen/delete | shinkansen_delete.ejs
/shinkansen/{n}/edit | shinkansen_edit.ejs
/shinkansen/{n}/delete | shinkansen_detail_delete.ejs

それぞれapp.getを用いてJSONファイルの中身を参照しながら表示する．
また新規作成と登録はapp.postメソッドを用いる．（そのため，元のJSONファイルは書き変わらない）
は書き変わらない）
ページの新規作成時は，app.postを用いてからのページを作り，そこを編集する形式とする．

### 詳細ページのレイアウト
ships，eurosから特記事項を削除したものとほとんど同じである
```
成田新幹線の詳細

起点　東京
終点　成田
地方　関東
主な経由地　千葉ニュータウン
現況　計画失効

編集
一覧に戻る
```