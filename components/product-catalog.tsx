"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { useLocale } from "@/components/locale-provider";
import {
  categories,
  products,
  type CategoryId,
  type Product,
} from "@/data/products";
import { productsCopy, siteConfig } from "@/data/site";
import { getCompactImage, getResponsiveImage } from "@/lib/asset-path";
import { getLocalizedText } from "@/lib/locale";

type CategoryFilter = CategoryId | "all";

/**
 * 渲染可筛选的产品目录，并以内联对话框展示单件产品的完整信息。
 *
 * @returns 产品目录组件。
 */
export function ProductCatalog(): React.JSX.Element {
  const { locale } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<number>(0);

  const visibleProducts = useMemo(() => {
    if (activeCategory === "all") {
      return products;
    }

    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  const activeCategoryName = useMemo(() => {
    if (!activeProduct) {
      return "";
    }

    const category = categories.find(
      (item) => item.id === activeProduct.category,
    );

    return category ? getLocalizedText(category.name, locale) : "";
  }, [activeProduct, locale]);

  useEffect(() => {
    const handleHash = (): void => {
      const hash = decodeURIComponent(window.location.hash.replace("#", ""));

      if (!hash) {
        return;
      }

      const matchedProduct = products.find(
        (product) => product.slug === hash,
      );

      if (matchedProduct) {
        setActiveImage(0);
        setActiveProduct(matchedProduct);
        return;
      }

      const matchedCategory = categories.find(
        (category) => category.id === hash,
      );

      if (matchedCategory) {
        setActiveCategory(matchedCategory.id);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);

    return () => {
      window.removeEventListener("hashchange", handleHash);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (activeProduct && !dialog.open) {
      dialog.showModal();
    }

    if (!activeProduct && dialog.open) {
      dialog.close();
    }
  }, [activeProduct]);

  /**
   * 切换目录筛选，并把当前系列写入地址栏 hash。
   *
   * @param category 目标系列或全部产品。
   */
  const handleSelectCategory = (category: CategoryFilter): void => {
    setActiveCategory(category);
    const nextHash = category === "all" ? "" : `#${category}`;
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${nextHash}`,
    );
  };

  /**
   * 打开单件产品详情。
   *
   * @param product 目标产品。
   */
  const handleOpenProduct = (product: Product): void => {
    setActiveImage(0);
    setActiveProduct(product);
  };

  /**
   * 关闭产品详情对话框。
   */
  const handleCloseProduct = (): void => {
    dialogRef.current?.close();
    setActiveProduct(null);
  };

  const enquiryHref = activeProduct
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        `Enquiry about ${activeProduct.code} ${activeProduct.name.en}`,
      )}`
    : `mailto:${siteConfig.email}`;

  return (
    <>
      <div className="catalog-toolbar">
        <div className="filter-tabs" role="group" aria-label="Filter by collection">
          <button
            type="button"
            className={activeCategory === "all" ? "is-active" : undefined}
            aria-pressed={activeCategory === "all"}
            onClick={() => handleSelectCategory("all")}
          >
            {getLocalizedText(productsCopy.allLabel, locale)}
            <span className="filter-count">{products.length}</span>
          </button>
          {categories.map((category) => {
            const count = products.filter(
              (product) => product.category === category.id,
            ).length;

            return (
              <button
                key={category.id}
                type="button"
                className={activeCategory === category.id ? "is-active" : undefined}
                aria-pressed={activeCategory === category.id}
                onClick={() => handleSelectCategory(category.id)}
              >
                {getLocalizedText(category.name, locale)}
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        <p className="catalog-status" role="status" aria-live="polite">
          {visibleProducts.length}{" "}
          {getLocalizedText(productsCopy.objectCount, locale)}
        </p>
      </div>

      <div className="catalog-grid">
        {visibleProducts.map((product, index) => {
          const category = categories.find(
            (item) => item.id === product.category,
          );
          const categoryName = category
            ? getLocalizedText(category.name, locale)
            : "";

          return (
            <button
              key={product.slug}
              type="button"
              id={product.slug}
              className="object-card"
              aria-haspopup="dialog"
              onClick={() => handleOpenProduct(product)}
            >
              <span className="object-frame">
                <img
                  {...getResponsiveImage(product.images[0])}
                  alt=""
                  width={900}
                  height={900}
                  sizes="(max-width: 40rem) 100vw, (max-width: 60rem) 50vw, 380px"
                  loading={index < 3 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : undefined}
                  decoding="async"
                />
              </span>
              <span className="wall-label">
                <span className="wall-label-name">
                  {getLocalizedText(product.name, locale)}
                </span>
                <span className="wall-label-meta">
                  {product.code}. {categoryName}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <dialog
        ref={dialogRef}
        className="object-dialog"
        aria-labelledby="object-dialog-title"
        onClose={() => setActiveProduct(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            handleCloseProduct();
          }
        }}
      >
        {activeProduct ? (
          <div className="dialog-grid">
            <div className="dialog-visual">
              <div className="dialog-main-image">
                <img
                  {...getResponsiveImage(activeProduct.images[activeImage])}
                  alt=""
                  width={900}
                  height={900}
                  sizes="(max-width: 60rem) 90vw, 640px"
                  decoding="async"
                />
              </div>
              <div className="dialog-thumbs">
                {activeProduct.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={index === activeImage ? "is-active" : undefined}
                    aria-label={`${getLocalizedText(activeProduct.name, locale)}, view ${index + 1}`}
                    aria-pressed={index === activeImage}
                    onClick={() => setActiveImage(index)}
                  >
                    <img
                      src={getCompactImage(image)}
                      alt=""
                      width={480}
                      height={480}
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="dialog-copy">
              <button
                type="button"
                className="dialog-close"
                aria-label={getLocalizedText(productsCopy.close, locale)}
                onClick={handleCloseProduct}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    d="M3 3l12 12M15 3L3 15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                </svg>
              </button>

              <p className="dialog-code">
                {activeProduct.code}, {activeCategoryName}
              </p>
              <h2 id="object-dialog-title">
                {getLocalizedText(activeProduct.name, locale)}
              </h2>
              <p className="dialog-description">
                {getLocalizedText(activeProduct.description, locale)}
              </p>
              <a className="btn dialog-action" href={enquiryHref}>
                {getLocalizedText(productsCopy.enquire, locale)}
              </a>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
