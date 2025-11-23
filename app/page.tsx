"use client";
import { useTrendingWS } from "@/app/hooks/useTrendingWS";
import Image from "next/image";
import SearchIcon from "@/public/icon/search-icon.svg";
import SortIcon from "@/public/icon/sort-icon.svg";
import {
  shortAddress,
  formatNumber,
  formatPrice,
  formatPercent,
  getImageUrl,
} from "@/app/utils/format";

export default function Home() {
  const { data } = useTrendingWS();
  console.log(data);

  return (
    <div className="w-full bg-background">
      <div className="w-full mx-auto">
        <table className="w-full table-fixed border-collapse">
          <thead>
            <tr className="table-header text-sm sticky top-0 bg-background z-10">
              <th className="table-cell w-[200px]">
                <div className="flex justify-start">Token</div>
              </th>
              <th className="table-cell w-[100px]">
                <div className="flex justify-center items-center">
                  Age
                  <Image
                    className="mx-1"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
              <th className="table-cell w-[150px]">
                <div className="flex justify-center items-center">
                  Liq
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                  / MC
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
              <th className="table-cell w-[200px]">
                <div className="flex justify-center items-center">
                  Price
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
              <th className="table-cell w-[200px]">
                <div className="flex justify-center items-center">
                  24h chg %
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
              <th className="table-cell w-[150px]">
                <div className="flex justify-center items-center">
                  24h TXs
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
              <th className="table-cell w-[150px]">
                <div className="flex justify-center items-center">
                  24h Vol
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
              <th className="table-cell w-[150px]">
                <div className="flex justify-center items-center">
                  1m%
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
              <th className="table-cell w-[150px]">
                <div className="flex justify-center items-center">
                  5m%
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
              <th className="table-cell w-[150px]">
                <div className="flex justify-center items-center">
                  1h%
                  <Image
                    className="mx-2"
                    src={SortIcon}
                    alt="search"
                    width={8}
                    height={8}
                  />
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {data?.map((item) => (
              <tr
                key={item.baseToken + item.quoteToken}
                className="table-row transition-colors cursor-pointer"
              >
                {/* ==== Token 列 ==== */}
                <td className="table-cell cell-divider">
                  <div className="flex items-center gap-3 ">
                    <Image
                      width={25}
                      height={25}
                      alt="logo"
                      src={`${getImageUrl(item.info)}`}
                      className="rounded"
                    />

                    <div className="flex flex-col leading-tight">
                      <span className="flex items-center text-(--color-text-primary) font-semibold text-sm gap-1">
                        {item.baseSymbol}
                        <Image
                          src={SearchIcon}
                          alt="search"
                          width={10}
                          height={10}
                        />
                      </span>

                      <span className="text-text-secondary text-sm">
                        {shortAddress(item.baseToken)}
                      </span>
                    </div>
                  </div>
                </td>

                {/* ==== Age ==== */}
                <td className="table-cell text-center cell-divider">
                  {item.timeDiff}
                </td>

                {/* ==== Liq / MC ==== */}
                <td className="table-cell text-center cell-divider">
                  <div className="flex flex-col leading-tight">
                    <span className="text-(--color-text-primary)">
                      {formatNumber(item.liquidity)}
                    </span>
                    <span className="text-text-secondary text-sm">
                      ${formatNumber(item.marketCap)}
                    </span>
                  </div>
                </td>

                {/* ==== Price ==== */}
                <td className="table-cell text-center cell-divider">
                  ${formatPrice(item.priceUsd)}
                </td>

                {/* ==== 24h chg ==== */}
                <td
                  className={`table-cell text-center cell-divider font-medium ${
                    item.priceChange24h > 0 ? "text-up" : "text-down"
                  }`}
                >
                  {formatPercent(item.priceChange24h)}
                </td>

                {/* ==== 24h TXs ==== */}
                <td className="table-cell text-center cell-divider">
                  <div className="flex flex-col leading-tight">
                    <span className="text-(--color-text-primary)">
                      {item.count24h}
                    </span>
                    <span className=" text-text-secondary text-sm">
                      <span className="text-up">{item.buyCount24h}</span>
                      <span>/</span>
                      <span className="text-down">{item.sellCount24h}</span>
                    </span>
                  </div>
                </td>

                {/* ==== 24h Vol ==== */}
                <td className="table-cell text-center cell-divider text-(--color-text-primary)">
                  {formatNumber(item.volumeUsd24h)}
                </td>

                {/* ==== 1m ==== */}
                <td
                  className={`table-cell text-center cell-divider ${
                    item.priceChange1m > 0 ? "text-up" : "text-down"
                  }`}
                >
                  {formatPercent(item.priceChange1m)}
                </td>

                {/* ==== 5m ==== */}
                <td
                  className={`table-cell text-center cell-divider ${
                    item.priceChange5m > 0 ? "text-up" : "text-down"
                  }`}
                >
                  {formatPercent(item.priceChange5m)}
                </td>

                {/* ==== 1h ==== */}
                <td
                  className={`table-cell text-center cell-divider ${
                    item.priceChange1h > 0 ? "text-up" : "text-down"
                  }`}
                >
                  {formatPercent(item.priceChange1h)}
                </td>
              </tr>
            ))}

            {/* no data */}
            {(!data || data.length === 0) && (
              <tr>
                <td
                  colSpan={10}
                  className="table-cell text-center text-text-secondary"
                >
                  暂无数据
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
