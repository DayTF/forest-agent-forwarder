/* eslint-disable */
import {
  CollectionCustomizer,
  TAggregation,
  TConditionTree,
  TPaginatedFilter,
  TPartialRow,
  TSortClause
} from '@forestadmin/agent';

export type AddressesCustomizer = CollectionCustomizer<Schema, 'addresses'>;
export type AddressesRecord = TPartialRow<Schema, 'addresses'>;
export type AddressesConditionTree = TConditionTree<Schema, 'addresses'>;
export type AddressesFilter = TPaginatedFilter<Schema, 'addresses'>;
export type AddressesSortClause = TSortClause<Schema, 'addresses'>;
export type AddressesAggregation = TAggregation<Schema, 'addresses'>;

export type BankAccountsCustomizer = CollectionCustomizer<Schema, 'bank_accounts'>;
export type BankAccountsRecord = TPartialRow<Schema, 'bank_accounts'>;
export type BankAccountsConditionTree = TConditionTree<Schema, 'bank_accounts'>;
export type BankAccountsFilter = TPaginatedFilter<Schema, 'bank_accounts'>;
export type BankAccountsSortClause = TSortClause<Schema, 'bank_accounts'>;
export type BankAccountsAggregation = TAggregation<Schema, 'bank_accounts'>;

export type CsOrganizationsCustomizer = CollectionCustomizer<Schema, 'cs_organizations'>;
export type CsOrganizationsRecord = TPartialRow<Schema, 'cs_organizations'>;
export type CsOrganizationsConditionTree = TConditionTree<Schema, 'cs_organizations'>;
export type CsOrganizationsFilter = TPaginatedFilter<Schema, 'cs_organizations'>;
export type CsOrganizationsSortClause = TSortClause<Schema, 'cs_organizations'>;
export type CsOrganizationsAggregation = TAggregation<Schema, 'cs_organizations'>;

export type IncomesCustomizer = CollectionCustomizer<Schema, 'incomes'>;
export type IncomesRecord = TPartialRow<Schema, 'incomes'>;
export type IncomesConditionTree = TConditionTree<Schema, 'incomes'>;
export type IncomesFilter = TPaginatedFilter<Schema, 'incomes'>;
export type IncomesSortClause = TSortClause<Schema, 'incomes'>;
export type IncomesAggregation = TAggregation<Schema, 'incomes'>;

export type OrganizationsCustomizer = CollectionCustomizer<Schema, 'organizations'>;
export type OrganizationsRecord = TPartialRow<Schema, 'organizations'>;
export type OrganizationsConditionTree = TConditionTree<Schema, 'organizations'>;
export type OrganizationsFilter = TPaginatedFilter<Schema, 'organizations'>;
export type OrganizationsSortClause = TSortClause<Schema, 'organizations'>;
export type OrganizationsAggregation = TAggregation<Schema, 'organizations'>;

export type OrganizationsViewsCustomizer = CollectionCustomizer<Schema, 'organizations_views'>;
export type OrganizationsViewsRecord = TPartialRow<Schema, 'organizations_views'>;
export type OrganizationsViewsConditionTree = TConditionTree<Schema, 'organizations_views'>;
export type OrganizationsViewsFilter = TPaginatedFilter<Schema, 'organizations_views'>;
export type OrganizationsViewsSortClause = TSortClause<Schema, 'organizations_views'>;
export type OrganizationsViewsAggregation = TAggregation<Schema, 'organizations_views'>;

export type TransactionsCustomizer = CollectionCustomizer<Schema, 'transactions'>;
export type TransactionsRecord = TPartialRow<Schema, 'transactions'>;
export type TransactionsConditionTree = TConditionTree<Schema, 'transactions'>;
export type TransactionsFilter = TPaginatedFilter<Schema, 'transactions'>;
export type TransactionsSortClause = TSortClause<Schema, 'transactions'>;
export type TransactionsAggregation = TAggregation<Schema, 'transactions'>;

export type ClaimsCustomizer = CollectionCustomizer<Schema, 'claims'>;
export type ClaimsRecord = TPartialRow<Schema, 'claims'>;
export type ClaimsConditionTree = TConditionTree<Schema, 'claims'>;
export type ClaimsFilter = TPaginatedFilter<Schema, 'claims'>;
export type ClaimsSortClause = TSortClause<Schema, 'claims'>;
export type ClaimsAggregation = TAggregation<Schema, 'claims'>;


export type Schema = {
  'addresses': {
    plain: {
      'address_type': number;
      'created_at': string;
      'id': number;
      'subject_id': number;
      'subject_type': string;
      'updated_at': string;
    };
    nested: {};
    flat: {};
  };
  'bank_accounts': {
    plain: {
      'created_at': string;
      'iban': string | null;
      'id': number;
      'organization_id': number;
      'subject_id': number | null;
      'subject_type': string | null;
      'updated_at': string;
    };
    nested: {
      'organization': Schema['organizations']['plain'] & Schema['organizations']['nested'];
    };
    flat: {
      'organization:created_at': string;
      'organization:id': number;
      'organization:name': string | null;
      'organization:updated_at': string;
    };
  };
  'claims': {
    plain: {
      'claimed_at': string | null;
      'created_at': string;
      'id': number;
      'organization_id': number;
      'status': string | null;
      'type': string | null;
      'updated_at': string;
    };
    nested: {};
    flat: {};
  };
  'cs_organizations': {
    plain: {
      'created_at': string;
      'id': number;
      'organization_id': number;
      'updated_at': string;
      'vip': boolean | null;
    };
    nested: {};
    flat: {};
  };
  'incomes': {
    plain: {
      'amount': number | null;
      'bank_account_id': number;
      'created_at': string;
      'id': number;
      'updated_at': string;
    };
    nested: {
      'bank_account': Schema['bank_accounts']['plain'] & Schema['bank_accounts']['nested'];
    };
    flat: {
      'bank_account:created_at': string;
      'bank_account:iban': string | null;
      'bank_account:id': number;
      'bank_account:organization_id': number;
      'bank_account:subject_id': number | null;
      'bank_account:subject_type': string | null;
      'bank_account:updated_at': string;
      'bank_account:organization:created_at': string;
      'bank_account:organization:id': number;
      'bank_account:organization:name': string | null;
      'bank_account:organization:updated_at': string;
    };
  };
  'organizations': {
    plain: {
      'created_at': string;
      'id': number;
      'name': string | null;
      'updated_at': string;
    };
    nested: {};
    flat: {};
  };
  'organizations_views': {
    plain: {
      'created_at': string;
      'id': number;
      'name': string | null;
      'updated_at': string;
    };
    nested: {};
    flat: {};
  };
  'transactions': {
    plain: {
      'bank_account_id': number;
      'created_at': string;
      'id': number;
      'subject_id': number;
      'subject_type': string;
      'updated_at': string;
    };
    nested: {
      'bank_account': Schema['bank_accounts']['plain'] & Schema['bank_accounts']['nested'];
    };
    flat: {
      'bank_account:created_at': string;
      'bank_account:iban': string | null;
      'bank_account:id': number;
      'bank_account:organization_id': number;
      'bank_account:subject_id': number | null;
      'bank_account:subject_type': string | null;
      'bank_account:updated_at': string;
      'bank_account:organization:created_at': string;
      'bank_account:organization:id': number;
      'bank_account:organization:name': string | null;
      'bank_account:organization:updated_at': string;
    };
  };
};
