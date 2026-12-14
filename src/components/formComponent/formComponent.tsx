/*
 * Copyright 2022 CS GROUP - France, http://www.c-s.fr
 * All rights reserved
 */

import 'isomorphic-fetch';
import React, { FC, useEffect, useRef, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  Controller,
  SubmitHandler,
  UseFormReturn,
  useWatch
} from 'react-hook-form';
import { Autocomplete } from '../autocomplete/autocomplete';
import { fetchQueryables } from '../../utils/fetchers/fetchQueryables';
import { CarbonCalendarAddAlt } from '../icons';
import { MapExtent } from '../map/mapExtent';
import SearchService from '../../utils/searchService';
import {
  carrySelected,
  createQueryablesRequestGuard
} from '../../utils/parameterValue';
import { IFormInput, IOptionType, IParameter } from '../../types';
import { AdditionalParameterFields } from './additionalParameterFields';
import { ParameterGroup } from './parameterGroup';
import { IMapSettings } from '../browser';
import { MoreParametersDropdown } from './moreParametersDropdown';
import { SubmitButtons } from './submitButtons';
import { showCustomErrorDialog } from '../customErrorDialog/customErrorDialog';
import { formatCustomError } from '../../utils/formatErrors';
import { NoParamsAlert } from './noParamsAlert';
import { LoadingState } from '../loadingState/loadingState';

export interface IFormComponentsProps {
  handleShowFeature: any;
  form: UseFormReturn<IFormInput, any, IFormInput>;
  handleGenerateQuery: (params: IParameter[]) => Promise<void>;
  ensureNotebookIsOpen: () => Promise<boolean>;
  mapSettings?: IMapSettings;
  fetchProducts: (
    providerValue: string | null | undefined,
    inputValue?: string
  ) => Promise<IOptionTypeBase[]>;
  fetchProviders: (
    collectionValue: string | null | undefined,
    inputValue?: string
  ) => Promise<IOptionTypeBase[]>;
  fetchProvidersLoading: boolean;
  fetchProductsLoading: boolean;
  providerRefreshKey: number;
}

export interface IOptionTypeBase {
  [key: string]: any;
}

export const FormComponent: FC<IFormComponentsProps> = ({
  handleShowFeature,
  form,
  handleGenerateQuery,
  ensureNotebookIsOpen,
  mapSettings,
  fetchProducts,
  fetchProviders,
  fetchProvidersLoading,
  fetchProductsLoading,
  providerRefreshKey
}) => {
  const [collections, setCollections] = useState<IOptionTypeBase[]>();
  const [providers, setProviders] = useState<IOptionTypeBase[]>();
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [isLoadingSearch, setIsLoadingSearch] = useState(false);
  const [openModal, setOpenModal] = useState(true);
  const [params, setParams] = useState<IParameter[]>([]);
  const [queryablesLoading, setQueryablesLoading] = useState(false);
  const [hasAdditionalParameters, setHasAdditionalParameters] = useState(true);
  const [optionalParams, setOptionalParams] = useState<IOptionType[]>([]);
  const requestGuard = useRef(createQueryablesRequestGuard());
  const refreshedParams = useRef<IParameter[]>();
  const paramsScope = useRef<{
    provider: string | null | undefined;
    collection: string | null | undefined;
  }>();

  const formValues = useWatch({ control: form.control });

  const { provider: providerValue, collection: collectionValue } = formValues;

  useEffect(() => {
    const fetchData = async () => await fetchProducts(providerValue);
    fetchData().then(list => setCollections(list));
  }, [providerValue]);

  useEffect(() => {
    const fetchData = async () => await fetchProviders(collectionValue);
    fetchData().then(list => setProviders(list));
  }, [collectionValue, providerRefreshKey]);

  const onSubmit: SubmitHandler<IFormInput> = async data => {
    if (!openModal) {
      handleGenerateQuery(params);
    }

    if (openModal) {
      setIsLoadingSearch(true);
      try {
        const featureCollection = await SearchService.search(1, data);

        if (!featureCollection?.features?.length) {
          throw {
            error: 'No result found',
            details: 'The search did not return any features.'
          };
        }

        handleShowFeature(featureCollection, openModal);
      } catch (err: any) {
        await showCustomErrorDialog(
          formatCustomError(err),
          'EODAG Labextension - search error'
        );
      } finally {
        setIsLoadingSearch(false);
      }
    }
  };

  const fetchParameters = async (
    query_params: { [key: string]: any } | undefined = undefined,
    keepSelected = false
  ): Promise<IParameter[] | undefined> => {
    let queryables;

    const isCurrent = requestGuard.current.start();
    setQueryablesLoading(true);
    if (collectionValue) {
      // Isolate the fetch queryables call and handle errors specifically for it
      try {
        queryables = await fetchQueryables(
          providerValue ?? '',
          collectionValue,
          query_params
        );
      } catch (error) {
        if (isCurrent()) {
          setQueryablesLoading(false);
          if (keepSelected) {
            return undefined;
          }
          paramsScope.current = {
            provider: providerValue,
            collection: collectionValue
          };
          refreshedParams.current = undefined;
          setParams([]);
          setOptionalParams([]);
          return [];
        }
        return undefined;
      }
      if (!isCurrent()) {
        return undefined;
      }
      const properties = keepSelected
        ? carrySelected(params, queryables.properties)
        : queryables.properties;
      paramsScope.current = {
        provider: providerValue,
        collection: collectionValue
      };
      refreshedParams.current = keepSelected ? properties : undefined;
      setParams(properties);

      setHasAdditionalParameters(queryables.additionalProperties);

      setQueryablesLoading(false);

      return properties;
    } else {
      throw new Error('No parameters found');
    }
  };

  useEffect(() => {
    if (collectionValue) {
      fetchParameters()
        .then(params => {
          if (!params) {
            return;
          }
          const defaultValues = params.reduce(
            (acc: { [key: string]: any }, param: IParameter) => {
              // Ensure param.value contains a 'default' property before accessing it
              if (param.value && 'default' in param.value) {
                acc[param.key] = param.value.default;
              }
              return acc;
            },
            {}
          );

          form.reset({
            ...defaultValues,
            geometry: formValues.geometry,
            provider: formValues.provider,
            collection: formValues.collection,
            additionalParameters: formValues.additionalParameters
          });

          const optionals = params
            // Filters all non-mandatory params
            .filter(param => !param.mandatory)
            .map(param => ({
              value: param.key,
              label: param.value.title ?? param.key,
              divider: false
            }));
          if (hasAdditionalParameters) {
            optionals.unshift({
              value: '',
              label: '',
              divider: true
            });
            optionals.unshift({
              value: 'custom',
              label: 'Custom Parameters',
              divider: false
            });
          }
          setOptionalParams(optionals);
        })
        .catch(error => {
          console.error('Error fetching parameters:', error);
        });
    } else {
      setQueryablesLoading(false);
    }
    return () => {
      requestGuard.current.invalidate();
      paramsScope.current = undefined;
    };
  }, [providerValue, collectionValue, hasAdditionalParameters]);

  useEffect(() => {
    if (
      !params.length ||
      params === refreshedParams.current ||
      hasAdditionalParameters ||
      !collectionValue ||
      paramsScope.current?.provider !== providerValue ||
      paramsScope.current?.collection !== collectionValue
    ) {
      return;
    }

    const query_params = params
      ? params.reduce(
          (acc: { [key: string]: string }, curr: any) => {
            const value = curr.value;

            acc[curr.key] =
              'selected' in value
                ? value.selected
                : 'default' in value
                  ? value.default
                  : 'const' in value
                    ? value.const
                    : undefined;

            return acc;
          },
          {} as { [key: string]: string }
        )
      : undefined;

    fetchParameters(query_params, true);
  }, [params]);

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const handleSelectDropdown = (param: IOptionType): void => {
    if (selectedOptions.includes(param.value)) {
      setSelectedOptions(
        selectedOptions.filter(option => option !== param.value)
      );
      if (param.value === 'custom') {
        form.setValue('additionalParameters', [], { shouldValidate: true });
      }
      form.resetField(param.value);
    } else {
      setSelectedOptions([...selectedOptions, param.value]);
    }
  };

  const renderParameterGroups = () => (
    <>
      {params.some(param => param.mandatory) || selectedOptions.length > 0 ? (
        <>
          <ParameterGroup
            form={form}
            params={params}
            setParams={setParams}
            mandatory
          />
          <ParameterGroup
            form={form}
            params={params}
            setParams={setParams}
            selectedOptions={selectedOptions}
          />
        </>
      ) : (
        <NoParamsAlert label={'No required parameter for this collection.'} />
      )}
    </>
  );

  return (
    <div className="jp-EodagWidget-wrapper">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="jp-EodagWidget-form"
      >
        {mapSettings && (
          <div className="jp-EodagWidget-map">
            <Controller
              name="geometry"
              control={form.control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <MapExtent
                  geometry={value}
                  onChange={onChange}
                  mapSettings={mapSettings}
                />
              )}
            />
          </div>
        )}
        <div className="jp-EodagWidget-fields">
          <Controller
            name="provider"
            control={form.control}
            render={({ field: { value } }) => (
              <Autocomplete
                label="Provider"
                placeholder="Any"
                suggestions={providers ? providers : []}
                value={value ?? null}
                disabled={fetchProvidersLoading}
                loadSuggestions={(inputValue: string) =>
                  fetchProviders(null, inputValue)
                }
                handleChange={(e: IOptionTypeBase | null) => {
                  const newValue = e === null ? null : e.value;
                  form.setValue('provider', newValue, {
                    shouldValidate: true
                  });
                }}
              />
            )}
          />
          <Controller
            name="collection"
            control={form.control}
            rules={{ required: true }}
            render={({ field: { value } }) => (
              <Autocomplete
                label="Collection"
                suggestions={collections ? collections : []}
                placeholder="S2_..."
                value={value ?? null}
                disabled={fetchProductsLoading}
                loadSuggestions={(inputValue: string) =>
                  fetchProducts(providerValue, inputValue)
                }
                handleChange={(e: IOptionTypeBase | null) => {
                  if (e === null) {
                    setParams([]);
                    setOptionalParams([]);
                    form.reset({
                      geometry: formValues.geometry,
                      provider: formValues.provider,
                      additionalParameters: formValues.additionalParameters
                    });
                    return form.setValue('collection', null, {
                      shouldValidate: true
                    });
                  }
                  form.setValue('collection', e.value, {
                    shouldValidate: true
                  });

                  if (e.value !== collectionValue) {
                    setSelectedOptions([]);
                    form.setValue(
                      'additionalParameters',
                      [{ name: '', value: '' }],
                      { shouldValidate: true }
                    );
                  }
                }}
              />
            )}
          />
          <div className="jp-EodagWidget-field">
            <label htmlFor="startDate">Date range</label>
            <div className="jp-EodagWidget-form-date-picker-wrapper">
              <div className="jp-EodagWidget-input-wrapper">
                <CarbonCalendarAddAlt height="22" width="22" />
                <Controller
                  name="startDate"
                  control={form.control}
                  rules={{ required: false }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <DatePicker
                      className="jp-EodagWidget-input jp-EodagWidget-input-with-svg"
                      selectsStart
                      startDate={startDate}
                      endDate={endDate}
                      maxDate={endDate}
                      onChange={(d: Date | null) => {
                        setStartDate(d);
                        onChange(d);
                      }}
                      onBlur={onBlur}
                      selected={value}
                      dateFormat={'dd/MM/yyyy'}
                      showMonthDropdown
                      showYearDropdown
                      dropdownMode="select"
                      isClearable
                      placeholderText="Start"
                    />
                  )}
                />
              </div>

              <div className="jp-EodagWidget-input-wrapper">
                <CarbonCalendarAddAlt height="22" width="22" />
                <Controller
                  name="endDate"
                  control={form.control}
                  rules={{ required: false }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <DatePicker
                      className="jp-EodagWidget-input jp-EodagWidget-input-with-svg"
                      selectsStart
                      startDate={startDate}
                      endDate={endDate}
                      onChange={(d: Date | null) => {
                        setEndDate(d);
                        onChange(d);
                      }}
                      onBlur={onBlur}
                      selected={value}
                      dateFormat={'dd/MM/yyyy'}
                      showMonthDropdown
                      showYearDropdown
                      dropdownMode="select"
                      isClearable
                      placeholderText="End"
                    />
                  )}
                />
              </div>
            </div>
          </div>

          <LoadingState disabled={queryablesLoading}>
            <>
              <div className={'jp-EodagWidget-optional-params-wrapper'}>
                <div className={'jp-EodagWidget-optional-params-title'}>
                  <p className="jp-EodagWidget-section-title">Parameters</p>
                  <MoreParametersDropdown
                    options={optionalParams}
                    onSelect={handleSelectDropdown}
                    selectedOptions={selectedOptions}
                    disabled={!optionalParams.length || queryablesLoading}
                  />
                </div>
                <div className="jp-EodagWidget-field">
                  {!params || !params.length ? (
                    <NoParamsAlert
                      label={'Select a collection to unlock custom parameters'}
                    />
                  ) : (
                    renderParameterGroups()
                  )}
                </div>
              </div>

              {selectedOptions.includes('custom') && (
                <AdditionalParameterFields
                  {...{
                    control: form.control,
                    register: form.register,
                    resetField: form.resetField,
                    collection: collectionValue,
                    additionalParameters: hasAdditionalParameters
                  }}
                />
              )}
            </>
          </LoadingState>
        </div>
        <div className="jp-EodagWidget-form-buttons">
          <SubmitButtons
            isLoadingSearch={isLoadingSearch}
            onPreviewClick={() => setOpenModal(true)}
            onGeneratingClick={() => setOpenModal(false)}
            collectionValue={collectionValue}
          />
        </div>
      </form>
    </div>
  );
};
